package com.hospital.queue.controller;

import com.hospital.queue.model.QueueTicket;
import com.hospital.queue.model.Service;
import com.hospital.queue.service.QueueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/queue")
public class QueueController {
    @Autowired
    private QueueService queueService;

    @PostMapping("/service")
    public ResponseEntity<Service> createService(@RequestBody Service service) {
        return ResponseEntity.ok(queueService.createService(service));
    }

    @PostMapping("/ticket")
    public ResponseEntity<QueueTicket> createTicket(@RequestBody QueueTicket ticket) {
        return ResponseEntity.ok(queueService.createTicket(ticket));
    }

    @PutMapping("/ticket/{ticketId}/status")
    public ResponseEntity<QueueTicket> updateTicketStatus(@PathVariable Long ticketId, @RequestBody String status) {
        return ResponseEntity.ok(queueService.updateTicketStatus(ticketId, status));
    }

    @PostMapping("/service/{serviceId}/call-next")
    public ResponseEntity<QueueTicket> callNextTicket(@PathVariable Long serviceId) {
        return ResponseEntity.ok(queueService.callNextTicket(serviceId));
    }

    @GetMapping("/services")
    public ResponseEntity<List<Service>> getAllServices() {
        return ResponseEntity.ok(queueService.getAllServices());
    }

    @GetMapping("/tickets/service/{serviceId}")
    public ResponseEntity<List<QueueTicket>> getTicketsByService(@PathVariable Long serviceId) {
        return ResponseEntity.ok(queueService.getTicketsByService(serviceId));
    }
}