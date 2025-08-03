package com.hospital.pharmacy.service;

import com.hospital.pharmacy.model.Medication;
import com.hospital.pharmacy.model.MedicationLot;
import com.hospital.pharmacy.model.Dispensation;
import com.hospital.pharmacy.model.DrugInteraction;
import com.hospital.pharmacy.repository.MedicationRepository;
import com.hospital.pharmacy.repository.MedicationLotRepository;
import com.hospital.pharmacy.repository.DispensationRepository;
import com.hospital.pharmacy.repository.DrugInteractionRepository;
import com.hospital.facturation.model.Facture;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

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
    private SimpMessagingTemplate messagingTemplate;

    public Medication saveMedication(Medication medication) {
        return medicationRepository.save(medication);
    }

    public MedicationLot saveMedicationLot(MedicationLot lot) {
        return medicationLotRepository.save(lot);
    }

    public Dispensation saveDispensation(Dispensation dispensation) {
        return dispensationRepository.save(dispensation);
    }

    public DrugInteraction saveDrugInteraction(DrugInteraction interaction) {
        return drugInteractionRepository.save(interaction);
    }

    public List<DrugInteraction> checkInteractions(List<Long> medicationIds) {
        return drugInteractionRepository.findByMedicationIds(medicationIds);
    }

    public void notifyDrugInteraction(DrugInteraction interaction) {
        messagingTemplate.convertAndSend("/topic/interactions", interaction.getSeverity());
    }

    public Facture generateFacture(String patientId, double amount) {
        Facture facture = new Facture();
        facture.setPatientId(patientId);
        facture.setAmount(amount);
        // Logique pour sauvegarder la facture
        return facture;
    }
}
