package com.hospital.assurance.service;

import com.hospital.assurance.model.Assurance;
import com.hospital.assurance.model.TicketModerateur;
import com.hospital.assurance.model.PatientAssurance;
import com.hospital.assurance.repository.AssuranceRepository;
import com.hospital.assurance.repository.TicketModerateurRepository;
import com.hospital.assurance.repository.PatientAssuranceRepository;
import com.hospital.patient.repository.PatientRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AssuranceService {
    @Autowired
    private AssuranceRepository assuranceRepository;

    @Autowired
    private TicketModerateurRepository ticketModerateurRepository;

    @Autowired
    private PatientAssuranceRepository patientAssuranceRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private Contract fabricContract;

    public Assurance createAssurance(Assurance assurance) {
        Assurance savedAssurance = assuranceRepository.save(assurance);
        try {
            fabricContract.submitTransaction("logAssuranceCreation",
                savedAssurance.getId().toString(),
                savedAssurance.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedAssurance;
    }

    public TicketModerateur createTicketModerateur(TicketModerateur ticketModerateur) {
        return ticketModerateurRepository.save(ticketModerateur);
    }

    public PatientAssurance assignAssuranceToPatient(PatientAssurance patientAssurance) {
        patientRepository.findById(patientAssurance.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        if (patientAssurance.getAssurance() != null) {
            assuranceRepository.findById(patientAssurance.getAssurance().getId())
                .orElseThrow(() -> new RuntimeException("Assurance not found"));
            ticketModerateurRepository.findById(patientAssurance.getTicketModerateur().getId())
                .orElseThrow(() -> new RuntimeException("Ticket Moderateur not found"));
        } else {
            patientAssurance.setIsActive(false); // No assurance case
            patientAssurance.setAssuranceNumber("NO_ASSURANCE");
            patientAssurance.setTicketModerateur(null);
        }
        PatientAssurance savedPatientAssurance = patientAssuranceRepository.save(patientAssurance);
        try {
            fabricContract.submitTransaction("logPatientAssuranceAssignment",
                savedPatientAssurance.getPatient().getUniqueId(),
                savedPatientAssurance.getAssurance() != null ? savedPatientAssurance.getAssurance().getName() : "NO_ASSURANCE",
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedPatientAssurance;
    }

    public List<Assurance> getAllAssurances() {
        return assuranceRepository.findAll();
    }

    public List<TicketModerateur> getTicketModerateursByAssuranceId(Long assuranceId) {
        return ticketModerateurRepository.findAll().stream()
            .filter(tm -> tm.getAssurance().getId().equals(assuranceId))
            .toList();
    }

    public List<PatientAssurance> getAssurancesByPatientId(Long patientId) {
        return patientAssuranceRepository.findByPatientId(patientId);
    }

    public Optional<Assurance> getAssuranceById(Long id) {
        return assuranceRepository.findById(id);
    }

    public Assurance updateAssurance(Long id, Assurance assuranceDetails) {
        Assurance assurance = assuranceRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Assurance not found"));
        assurance.setName(assuranceDetails.getName());
        assurance.setDescription(assuranceDetails.getDescription());
        Assurance updatedAssurance = assuranceRepository.save(assurance);
        try {
            fabricContract.submitTransaction("logAssuranceUpdate",
                updatedAssurance.getId().toString(),
                updatedAssurance.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedAssurance;
    }

    public void deleteAssurance(Long id) {
        Assurance assurance = assuranceRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Assurance not found"));
        assuranceRepository.delete(assurance);
        try {
            fabricContract.submitTransaction("logAssuranceDeletion",
                id.toString(),
                assurance.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
    }
}