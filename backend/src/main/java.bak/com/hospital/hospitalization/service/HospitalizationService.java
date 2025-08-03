package com.hospital.hospitalization.service;

import com.hospital.hospitalization.model.*;
import com.hospital.patient.model.Patient*;
import com.hospital.hospitalization.repository.*;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.facturation.repository.FactureRepository;
import com.hospital.queue.repository.ServiceRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
public class HospitalizationService {
    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private BedRepository bedRepository;

    @Autowired
    private HospitalizationRepository hospitalizationRepository;

    @Autowired
    private ClinicalDocumentRepository clinicalDocumentRepository;

    @Autowired
    private AdmissionFormRepository admissionFormRepository;

    @Autowired
    private DischargeFormRepository dischargeFormRepository;

    @Autowired
    private HospitalizationFormRepository hospitalizationFormRepository;

    @Autowired
    private TransferFormRepository transferFormRepository;

    @Autowired
    private BirthCertificateRepository birthCertificateRepository;

    @Autowired
    private DeathCertificateRepository deathCertificateRepository;

    @Autowired
    private ReleaseFormRepository releaseFormRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private FactureRepository factureRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private Contract fabricContract;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public Room createRoom(Room room) {
        serviceRepository.findById(room.getService().getId())
            .orElseThrow(() -> new RuntimeException("Service not found"));
        Room savedRoom = roomRepository.save(room);

        try {
            fabricContract.submitTransaction("logRoomCreation",
                savedRoom.getId().toString(),
                savedRoom.getNumber(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedRoom;
    }

    public Bed createBed(Bed bed) {
        Room room = roomRepository.findById(bed.getRoom().getId())
            .orElseThrow(() -> new RuntimeException("Room not found"));
        bed.setStatus("FREE");
        Bed savedBed = bedRepository.save(bed);

        try {
            fabricContract.submitTransaction("logBedCreation",
                savedBed.getId().toString(),
                room.getNumber() + "-" + savedBed.getNumber(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedBed;
    }

    public Hospitalization admitPatient(Hospitalization hospitalization, AdmissionForm admissionForm) {
        Patient patient = patientRepository.findById(hospitalization.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        Bed bed = bedRepository.findById(hospitalization.getBed().getId())
            .orElseThrow(() -> new RuntimeException("Bed not found"));
        if (!bed.getStatus().equals("FREE")) {
            throw new RuntimeException("Bed is not free");
        }

        hospitalization.setAdmissionDate(LocalDateTime.now());
        bed.setStatus("OCCUPIED");
        bedRepository.save(bed);
        Hospitalization savedHospitalization = hospitalizationRepository.save(hospitalization);

        admissionForm.setHospitalization(savedHospitalization);
        admissionForm.setCreatedAt(LocalDateTime.now());
        admissionFormRepository.save(admissionForm);

        try {
            fabricContract.submitTransaction("logPatientAdmission",
                savedHospitalization.getId().toString(),
                patient.getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }

        messagingTemplate.convertAndSend("/topic/hospitalization-updates", savedHospitalization);
        return savedHospitalization;
    }

    public Hospitalization dischargePatient(Long hospitalizationId, DischargeForm dischargeForm) {
        Hospitalization hospitalization = hospitalizationRepository.findById(hospitalizationId)
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        Bed bed = bedRepository.findById(hospitalization.getBed().getId())
            .orElseThrow(() -> new RuntimeException("Bed not found"));

        // Verify payment status
        factureRepository.findAll().stream()
            .filter(f -> f.getPatient().getId().equals(hospitalization.getPatient().getId()) && f.getStatus().equals("UNPAID"))
            .findAny()
            .ifPresent(f -> { throw new RuntimeException("Unpaid invoices exist"); });

        hospitalization.setDischargeDate(LocalDateTime.now());
        bed.setStatus("FREE");
        bedRepository.save(bed);
        Hospitalization updatedHospitalization = hospitalizationRepository.save(hospitalization);

        dischargeForm.setHospitalization(updatedHospitalization);
        dischargeForm.setCreatedAt(LocalDateTime.now());
        dischargeFormRepository.save(dischargeForm);

        try {
            fabricContract.submitTransaction("logPatientDischarge",
                updatedHospitalization.getId().toString(),
                updatedHospitalization.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }

        messagingTemplate.convertAndSend("/topic/hospitalization-updates", updatedHospitalization);
        return updatedHospitalization;
    }

    public Hospitalization transferPatient(Long hospitalizationId, TransferForm transferForm) {
        Hospitalization hospitalization = hospitalizationRepository.findById(hospitalizationId)
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        Bed oldBed = bedRepository.findById(hospitalization.getBed().getId())
            .orElseThrow(() -> new RuntimeException("Bed not found"));

        if (transferForm.getDestinationServiceId() != null) {
            Bed newBed = bedRepository.findAll().stream()
                .filter(b -> b.getRoom().getService().getId().equals(transferForm.getDestinationServiceId()) && b.getStatus().equals("FREE"))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("No free bed in destination service"));
            oldBed.setStatus("FREE");
            newBed.setStatus("OCCUPIED");
            bedRepository.save(oldBed);
            bedRepository.save(newBed);
            hospitalization.setBed(newBed);
        }

        Hospitalization updatedHospitalization = hospitalizationRepository.save(hospitalization);
        transferForm.setHospitalization(updatedHospitalization);
        transferForm.setCreatedAt(LocalDateTime.now());
        transferFormRepository.save(transferForm);

        try {
            fabricContract.submitTransaction("logPatientTransfer",
                updatedHospitalization.getId().toString(),
                updatedHospitalization.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }

        messagingTemplate.convertAndSend("/topic/hospitalization-updates", updatedHospitalization);
        return updatedHospitalization;
    }

    public BirthCertificate createBirthCertificate(BirthCertificate certificate) {
        Hospitalization hospitalization = hospitalizationRepository.findById(certificate.getHospitalization().getId())
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        certificate.setCreatedAt(LocalDateTime.now());
        BirthCertificate savedCertificate = birthCertificateRepository.save(certificate);

        try {
            fabricContract.submitTransaction("logBirthCertificate",
                savedCertificate.getId().toString(),
                hospitalization.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedCertificate;
    }

    public DeathCertificate createDeathCertificate(DeathCertificate certificate) {
        Hospitalization hospitalization = hospitalizationRepository.findById(certificate.getHospitalization().getId())
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        certificate.setCreatedAt(LocalDateTime.now());
        DeathCertificate savedCertificate = deathCertificateRepository.save(certificate);

        try {
            fabricContract.submitTransaction("logDeathCertificate",
                savedCertificate.getId().toString(),
                hospitalization.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedCertificate;
    }

    public ReleaseForm createReleaseForm(ReleaseForm releaseForm) {
        Hospitalization hospitalization = hospitalizationRepository.findById(releaseForm.getHospitalization().getId())
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        releaseForm.setCreatedAt(LocalDateTime.now());
        ReleaseForm savedReleaseForm = releaseFormRepository.save(releaseForm);

        try {
            fabricContract.submitTransaction("logReleaseForm",
                savedReleaseForm.getId().toString(),
                hospitalization.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedReleaseForm;
    }

    public ClinicalDocument addClinicalDocument(ClinicalDocument document) {
        Hospitalization hospitalization = hospitalizationRepository.findById(document.getHospitalization().getId())
            .orElseThrow(() -> new RuntimeException("Hospitalization not found"));
        document.setCreatedAt(LocalDateTime.now());
        ClinicalDocument savedDocument = clinicalDocumentRepository.save(document);

        try {
            fabricContract.submitTransaction("logClinicalDocument",
                savedDocument.getId().toString(),
                hospitalization.getPatient().getUniqueId(),
                document.getDocumentType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedDocument;
    }

    public List<Room> getRoomsByService(Long serviceId) {
        return roomRepository.findAll().stream()
            .filter(r -> r.getService().getId().equals(serviceId))
            .toList();
    }

    public List<Bed> getBedsByRoom(Long roomId) {
        return bedRepository.findAll().stream()
            .filter(b -> b.getRoom().getId().equals(roomId))
            .toList();
    }

    public Hospitalization getHospitalizationByBed(Long bedId) {
        return hospitalizationRepository.findAll().stream()
            .filter(h -> h.getBed().getId().equals(bedId) && h.getDischargeDate() == null)
            .findFirst()
            .orElse(null);
    }
}
