package com.hospital.facturation.controller;

import com.hospital.facturation.model.Facture;
import com.hospital.facturation.model.Prestation;
import com.hospital.facturation.model.PrestationGroup;
import com.hospital.facturation.service.FacturationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/factures")
public class FacturationController {
    @Autowired
    private FacturationService facturationService;

    @PostMapping("/prestation")
    public ResponseEntity<Prestation> createPrestation(@RequestBody Prestation prestation) {
        return ResponseEntity.ok(facturationService.createPrestation(prestation));
    }

    @PostMapping("/prestation-group")
    public ResponseEntity<PrestationGroup> createPrestationGroup(@RequestBody PrestationGroup group) {
        return ResponseEntity.ok(facturationService.createPrestationGroup(group));
    }

    @PostMapping
    public ResponseEntity<Facture> createFacture(@RequestBody Facture facture) {
        return ResponseEntity.ok(facturationService.createFacture(facture));
    }

    @PutMapping("/{id}/verify")
    public ResponseEntity<Facture> verifyFacture(@PathVariable Long id) {
        return ResponseEntity.ok(facturationService.verifyFacture(id));
    }

    @PutMapping("/{id}/validate")
    public ResponseEntity<Facture> validateFacture(@PathVariable Long id, @RequestBody FactureValidationRequest request) {
        return ResponseEntity.ok(facturationService.validateFacture(id, request.getCashierName(), request.getAdditionalInfo()));
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<Facture> payFacture(@PathVariable Long id) {
        return ResponseEntity.ok(facturationService.payFacture(id));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Facture> cancelFacture(@PathVariable Long id) {
        return ResponseEntity.ok(facturationService.cancelFacture(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Facture>> searchFactures(
        @RequestParam String status,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end
    ) {
        return ResponseEntity.ok(facturationService.searchFactures(status, start, end));
    }

    @GetMapping("/prestations")
    public ResponseEntity<List<Prestation>> getAllPrestations() {
        return ResponseEntity.ok(facturationService.getAllPrestations());
    }

    @GetMapping("/prestation-groups")
    public ResponseEntity<List<PrestationGroup>> getAllPrestationGroups() {
        return ResponseEntity.ok(facturationService.getAllPrestationGroups());
    }
}

class FactureValidationRequest {
    private String cashierName;
    private String additionalInfo;

    public String getCashierName() { return cashierName; }
    public void setCashierName(String cashierName) { this.cashierName = cashierName; }
    public String getAdditionalInfo() { return additionalInfo; }
    public void setAdditionalInfo(String additionalInfo) { this.additionalInfo = additionalInfo; }
}