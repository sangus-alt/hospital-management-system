package com.hospital.queue.service;

import com.hospital.queue.model.QueueTicket;
import com.hospital.queue.model.QueueNotification;
import com.hospital.queue.model.Service;
import com.hospital.queue.repository.QueueTicketRepository;
import com.hospital.queue.repository.QueueNotificationRepository;
import com.hospital.queue.repository.ServiceRepository;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.config.repository.UserRepository;
import com.hospital.facturation.repository.PrestationRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class QueueService {
    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private QueueTicketRepository ticketRepository;

    @Autowired
    private QueueNotificationRepository notificationRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PrestationRepository prestationRepository;

    @Autowired
    private Contract fabricContract;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public Service createService(Service service) {
        Service savedService = serviceRepository.save(service);
        try {
            fabricContract.submitTransaction("logServiceCreation",
                savedService.getId().toString(),
                savedService.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedService;
    }

    public QueueTicket createTicket(QueueTicket ticket) {
        patientRepository.findById(ticket.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        Service service = serviceRepository.findById(ticket.getService().getId())
            .orElseThrow(() -> new RuntimeException("Service not found"));

        // Generate ticket number and order number
        ticket.setTicketNumber("TICKET-" + UUID.randomUUID().toString());
        ticket.setOrderNumber(calculateNextOrderNumber(service));
        ticket.setStatus("WAITING");
        ticket.setCreatedAt(LocalDateTime.now());
        QueueTicket savedTicket = ticketRepository.save(ticket);

        // Notify relevant users
        notifyUsers(savedTicket);

        // Broadcast update to WebSocket
        messagingTemplate.convertAndSend("/topic/queue-updates", savedTicket);

        try {
            fabricContract.submitTransaction("logTicketCreation",
                savedTicket.getTicketNumber(),
                savedTicket.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedTicket;
    }

    public QueueTicket updateTicketStatus(Long ticketId, String status) {
        QueueTicket ticket = ticketRepository.findById(ticketId)
            .orElseThrow(() -> new RuntimeException("Ticket not found"));
        
        if (!status.matches("WAITING|IN_PROGRESS|SEEN|EXITED")) {
            throw new RuntimeException("Invalid status");
        }

        ticket.setStatus(status);
        QueueTicket updatedTicket = ticketRepository.save(ticket);

        // Notify users and broadcast update
        notifyUsers(updatedTicket);
        messagingTemplate.convertAndSend("/topic/queue-updates", updatedTicket);

        try {
            fabricContract.submitTransaction("logTicketStatusUpdate",
                updatedTicket.getTicketNumber(),
                status,
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedTicket;
    }

    public QueueTicket callNextTicket(Long serviceId) {
        Service service = serviceRepository.findById(serviceId)
            .orElseThrow(() -> new RuntimeException("Service not found"));

        List<QueueTicket> tickets = ticketRepository.findAll().stream()
            .filter(t -> t.getService().getId().equals(serviceId) && t.getStatus().equals("WAITING"))
            .sorted((t1, t2) -> {
                if (t1.getPriority().equals("URGENT") && !t2.getPriority().equals("URGENT")) return -1;
                if (!t1.getPriority().equals("URGENT") && t2.getPriority().equals("URGENT")) return 1;
                return t1.getOrderNumber().compareTo(t2.getOrderNumber());
            })
            .toList();

        if (tickets.isEmpty()) {
            throw new RuntimeException("No waiting tickets for this service");
        }

        QueueTicket nextTicket = tickets.get(0);
        nextTicket.setStatus("IN_PROGRESS");
        QueueTicket updatedTicket = ticketRepository.save(nextTicket);

        // Notify users and broadcast update
        notifyUsers(updatedTicket);
        messagingTemplate.convertAndSend("/topic/queue-updates", updatedTicket);

        try {
            fabricContract.submitTransaction("logTicketCall",
                updatedTicket.getTicketNumber(),
                updatedTicket.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedTicket;
    }

    private Integer calculateNextOrderNumber(Service service) {
        List<QueueTicket> tickets = ticketRepository.findAll().stream()
            .filter(t -> t.getService().getId().equals(service.getId()))
            .toList();
        return tickets.stream()
            .mapToInt(QueueTicket::getOrderNumber)
            .max()
            .orElse(0) + 1;
    }

    private void notifyUsers(QueueTicket ticket) {
        List<com.hospital.user.model.User> users = userRepository.findAll().stream()
            .filter(u -> u.getRoles().contains(getRoleForService(ticket.getService().getName())))
            .toList();

        for (com.hospital.user.model.User user : users) {
            QueueNotification notification = new QueueNotification();
            notification.setTicket(ticket);
            notification.setUser(user);
            notification.setMessage(String.format("Ticket %s (%s) pour %s %s est %s",
                ticket.getTicketNumber(),
                ticket.getService().getName(),
                ticket.getPatient().getFirstName(),
                ticket.getPatient().getLastName(),
                ticket.getStatus()));
            notification.setSentAt(LocalDateTime.now());
            notificationRepository.save(notification);

            // Send WebSocket notification
            messagingTemplate.convertAndSendToUser(
                user.getUsername(),
                "/queue/notifications",
                notification.getMessage()
            );
        }
    }

    private String getRoleForService(String serviceName) {
        switch (serviceName.toLowerCase()) {
            case "consultation": return "doctor";
            case "laboratoire": return "lab_technician";
            case "radiologie": return "radiologist";
            case "infirmerie": return "nurse";
            default: return "admin";
        }
    }

    public List<Service> getAllServices() {
        return serviceRepository.findAll();
    }

    public List<QueueTicket> getTicketsByService(Long serviceId) {
        return ticketRepository.findAll().stream()
            .filter(t -> t.getService().getId().equals(serviceId))
            .toList();
    }
}
