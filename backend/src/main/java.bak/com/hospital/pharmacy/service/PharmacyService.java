package com.hospital.pharmacy.service;

import com.hospital.facturation.model.Facture;
import com.hospital.facturation.repository.FactureRepository;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.pharmacy.model.Dispensation;
import com.hospital.pharmacy.model.DrugInteraction;
import com.hospital.pharmacy.model.Medication;
import com.hospital.pharmacy.model.MedicationLot;
import com.hospital.pharmacy.repository.DispensationRepository;
import com.hospital.pharmacy.repository.DrugInteractionRepository;
import com.hospital.pharmacy.repository.MedicationLotRepository;
import com.hospital.pharmacy.repository.MedicationRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PharmacyService {
    @Autowired
    private MedicationRepository medicationRepository;

    @Autowired
    private MedicationLotRepository medicationLotRepository;

    @Autowired
    private DispensationRepository dispensationRepository;

    @Autowired
    private DrugInteractionRepository drugInteractionRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private FactureRepository factureRepository;

    @Autowired
    private Contract fabricContract;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public Medication createMedication(Medication medication) {
        medication.setStock(0);
        Medication savedMedication = medicationRepository.save(medication);

        try {
            fabricContract.submitTransaction("logMedicationCreation",
                savedMedication.getId().toString(),
                savedMedication.getCode(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedMedication;
    }

    public MedicationLot addMedicationLot(MedicationLot lot) {
        Medication medication = medicationRepository.findById(lot.getMedication().getId())
            .orElseThrow(() -> new RuntimeException("Medication not found"));
        lot.setEntryDate(LocalDate.now());
        MedicationLot savedLot = medicationLotRepository.save(lot);
        medication.setStock(medication.getStock() + lot.getQuantity());
        medicationRepository.save(medication);

        try {
            fabricContract.submitTransaction("logMedicationLotAddition",
                savedLot.getId().toString(),
                medication.getCode() + ":" + lot.getLotNumber(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        messagingTemplate.convertAndSend("/topic/pharmacy-updates", savedLot);
        return savedLot;
    }

    public Dispensation dispenseMedication(Dispensation dispensation) {
        Medication medication = medicationRepository.findById(dispensation.getMedication().getId())
            .orElseThrow(() -> new RuntimeException("Medication not found"));
        Patient patient = patientRepository.findById(dispensation.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        if (medication.getStock() < dispensation.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        List<DrugInteraction> interactions = checkDrugInteractions(dispensation.getMedication().getId(), patient.getId());
        if (!interactions.isEmpty()) {
            throw new RuntimeException("Drug interactions detected: " + interactions.get(0).getDescription());
        }

        medication.setStock(medication.getStock() - dispensation.getQuantity());
        medicationRepository.save(medication);
        dispensation.setDispensationDate(LocalDateTime.now());
        Dispensation savedDispensation = dispensationRepository.save(dispensation);

        Facture facture = new Facture();
        facture.setPatient(patient);
        facture.setAmount(dispensation.getQuantity() * 10.0); // Example pricing
        facture.setStatus("UNPAID");
        facture.setCreatedAt(LocalDateTime.now());
        factureRepository.save(facture);

        try {
            fabricContract.submitTransaction("logDispensation",
                savedDispensation.getId().toString(),
                patient.getUniqueId(),
                medication.getCode(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        messagingTemplate.convertAndSend("/topic/pharmacy-updates", savedDispensation);
        return savedDispensation;
    }

    public DrugInteraction addDrugInteraction(DrugInteraction interaction) {
        medicationRepository.findById(interaction.getMedicationA().getId())
            .orElseThrow(() -> new RuntimeException("Medication A not found"));
        medicationRepository.findById(interaction.getMedicationB().getId())
            .orElseThrow(() -> new RuntimeException("Medication B not found"));
        DrugInteraction savedInteraction = drugInteractionRepository.save(interaction);

        try {
            fabricContract.submitTransaction("logDrugInteraction",
                savedInteraction.getId().toString(),
                interaction.getMedicationA().getCode() + ":" + interaction.getMedicationB().getCode(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedInteraction;
    }

    private List<DrugInteraction> checkDrugInteractions(Long medicationId, Long patientId) {
        List<Dispensation> patientDispensations = dispensationRepository.findAll().stream()
            .filter(d -> d.getPatient().getId().equals(patientId))
            .toList();
        return patientDispensations.stream()
            .flatMap(d -> drugInteractionRepository.findByMedicationAIdOrMedicationBId(medicationId, d.getMedication().getId()).stream())
            .filter(i -> i.getSeverity().equals("HIGH"))
            .toList();
    }

    public List<Medication> getLowStockMedications(Integer threshold) {
        return medicationRepository.findAll().stream()
            .filter(m -> m.getStock() <= threshold)
            .toList();
    }

    public List<MedicationLot> getExpiringLots(LocalDate threshold) {
        return medicationLotRepository.findAll().stream()
            .filter(l -> l.getExpirationDate().isBefore(threshold))
            .toList();
    }

    @Service
   public class PharmacyService {
    public Facture dispenseMedication(Long patientId) {
        Patient patient = new Patient(); // Remplacer par un appel repository
        Facture facture = new Facture();
        facture.setPatientId(patientId.toString());
        facture.setAmount(100.0); // Exemple
        return facture;
    }
  }
}
