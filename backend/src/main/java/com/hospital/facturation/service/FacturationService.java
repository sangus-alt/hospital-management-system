package com.hospital.facturation.service;

import com.hospital.facturation.model.Facture;
import com.hospital.facturation.model.Prestation;
import com.hospital.facturation.model.PrestationGroup;
import com.hospital.facturation.repository.FactureRepository;
import com.hospital.facturation.repository.PrestationRepository;
import com.hospital.facturation.repository.PrestationGroupRepository;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.assurance.repository.PatientAssuranceRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class FacturationService {
    @Autowired
    private FactureRepository factureRepository;

    @Autowired
    private PrestationRepository prestationRepository;

    @Autowired
    private PrestationGroupRepository prestationGroupRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private PatientAssuranceRepository patientAssuranceRepository;

    @Autowired
    private Contract fabricContract;

    public Prestation createPrestation(Prestation prestation) {
        Prestation savedPrestation = prestationRepository.save(prestation);
        try {
            fabricContract.submitTransaction("logPrestationCreation",
                savedPrestation.getId().toString(),
                savedPrestation.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedPrestation;
    }

    public PrestationGroup createPrestationGroup(PrestationGroup group) {
        PrestationGroup savedGroup = prestationGroupRepository.save(group);
        try {
            fabricContract.submitTransaction("logPrestationGroupCreation",
                savedGroup.getId().toString(),
                savedGroup.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedGroup;
    }

    public Facture createFacture(Facture facture) {
        patientRepository.findById(facture.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        if (facture.getPrimaryAssurance() != null) {
            patientAssuranceRepository.findById(facture.getPrimaryAssurance().getId())
                .orElseThrow(() -> new RuntimeException("Primary assurance not found"));
        }
        if (facture.getComplementaryAssurance() != null) {
            patientAssuranceRepository.findById(facture.getComplementaryAssurance().getId())
                .orElseThrow(() -> new RuntimeException("Complementary assurance not found"));
        }

        facture.setFactureNumber("FAC-" + UUID.randomUUID().toString());
        facture.setCreatedAt(LocalDateTime.now());
        facture.setStatus("DRAFT");

        // Calculate amounts
        double total = 0.0;
        for (Long prestationId : facture.getPrestationIds()) {
            Prestation prestation = prestationRepository.findById(prestationId)
                .orElseThrow(() -> new RuntimeException("Prestation not found"));
            total += prestation.getDefaultPrice() + (prestation.getSupplement() != null ? prestation.getSupplement() : 0);
        }
        for (Long groupId : facture.getPrestationGroupIds()) {
            PrestationGroup group = prestationGroupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Prestation group not found"));
            total += group.getGroupPrice();
        }
        facture.setTotalAmount(total);

        // Apply assurance percentages
        double patientAmount = total;
        double assuranceAmount = 0.0;
        if (facture.getPrimaryAssurance() != null && facture.getPrimaryAssurance().getIsActive()) {
            patientAmount = total * (facture.getPrimaryAssurance().getTicketModerateur().getPatientPercentage() / 100);
            assuranceAmount = total * (facture.getPrimaryAssurance().getTicketModerateur().getAssurancePercentage() / 100);
        }
        if (facture.getComplementaryAssurance() != null && facture.getComplementaryAssurance().getIsActive()) {
            double remaining = patientAmount;
            patientAmount = remaining * (facture.getComplementaryAssurance().getTicketModerateur().getPatientPercentage() / 100);
            assuranceAmount += remaining * (facture.getComplementaryAssurance().getTicketModerateur().getAssurancePercentage() / 100);
        }
        facture.setPatientAmount(patientAmount);
        facture.setAssuranceAmount(assuranceAmount);
        facture.setRemainingAmount(total - patientAmount - assuranceAmount);

        Facture savedFacture = factureRepository.save(facture);
        try {
            fabricContract.submitTransaction("logFactureCreation",
                savedFacture.getFactureNumber(),
                savedFacture.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedFacture;
    }

    public Facture verifyFacture(Long id) {
        Facture facture = factureRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Facture not found"));
        facture.setStatus("VERIFIED");
        facture.setUpdatedAt(LocalDateTime.now());
        Facture updatedFacture = factureRepository.save(facture);
        try {
            fabricContract.submitTransaction("logFactureVerification",
                updatedFacture.getFactureNumber(),
                updatedFacture.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedFacture;
    }

    public Facture validateFacture(Long id, String cashierName, String additionalInfo) {
        Facture facture = factureRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Facture not found"));
        facture.setStatus("VALIDATED");
        facture.setCashierName(cashierName);
        facture.setAdditionalInfo(additionalInfo);
        facture.setUpdatedAt(LocalDateTime.now());
        Facture updatedFacture = factureRepository.save(facture);
        try {
            fabricContract.submitTransaction("logFactureValidation",
                updatedFacture.getFactureNumber(),
                updatedFacture.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedFacture;
    }

    public Facture payFacture(Long id) {
        Facture facture = factureRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Facture not found"));
        facture.setStatus("PAID");
        facture.setRemainingAmount(0.0);
        facture.setUpdatedAt(LocalDateTime.now());
        Facture updatedFacture = factureRepository.save(facture);
        try {
            fabricContract.submitTransaction("logFacturePayment",
                updatedFacture.getFactureNumber(),
                updatedFacture.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedFacture;
    }

    public Facture cancelFacture(Long id) {
        Facture facture = factureRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Facture not found"));
        facture.setStatus("CANCELLED");
        facture.setUpdatedAt(LocalDateTime.now());
        Facture updatedFacture = factureRepository.save(facture);
        try {
            fabricContract.submitTransaction("logFactureCancellation",
                updatedFacture.getFactureNumber(),
                updatedFacture.getPatient().getUniqueId(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedFacture;
    }

    public List<Facture> searchFactures(String status, LocalDateTime start, LocalDateTime end) {
        return factureRepository.findByStatusAndCreatedAtBetween(status, start, end);
    }

    public List<Prestation> getAllPrestations() {
        return prestationRepository.findAll();
    }

    public List<PrestationGroup> getAllPrestationGroups() {
        return prestationGroupRepository.findAll();
    }
}