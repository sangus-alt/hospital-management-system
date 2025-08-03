package com.hospital.pharmacy.controller;

import com.hospital.pharmacy.model.Dispensation;
import com.hospital.pharmacy.model.DrugInteraction;
import com.hospital.pharmacy.model.Medication;
import com.hospital.pharmacy.model.MedicationLot;
import com.hospital.pharmacy.service.PharmacyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/pharmacy")
public class PharmacyController {
    @Autowired
    private PharmacyService pharmacyService;

    @PostMapping("/medication")
    public ResponseEntity<Medication> createMedication(@RequestBody Medication medication) {
        return ResponseEntity.ok(pharmacyService.createMedication(medication));
    }

    @PostMapping("/medication-lot")
    public ResponseEntity<MedicationLot> addMedicationLot(@RequestBody MedicationLot lot) {
        return ResponseEntity.ok(pharmacyService.addMedicationLot(lot));
    }

    @PostMapping("/dispensation")
    public ResponseEntity<Dispensation> dispenseMedication(@RequestBody Dispensation dispensation) {
        return ResponseEntity.ok(pharmacyService.dispenseMedication(dispensation));
    }

    @PostMapping("/drug-interaction")
    public ResponseEntity<DrugInteraction> addDrugInteraction(@RequestBody DrugInteraction interaction) {
        return ResponseEntity.ok(pharmacyService.addDrugInteraction(interaction));
    }

    @GetMapping("/low-stock")
    public ResponseEntity<List<Medication>> getLowStockMedications(@RequestParam Integer threshold) {
        return ResponseEntity.ok(pharmacyService.getLowStockMedications(threshold));
    }

    @GetMapping("/expiring-lots")
    public ResponseEntity<List<MedicationLot>> getExpiringLots(@RequestParam String threshold) {
        return ResponseEntity.ok(pharmacyService.getExpiringLots(LocalDate.parse(threshold)));
    }
}