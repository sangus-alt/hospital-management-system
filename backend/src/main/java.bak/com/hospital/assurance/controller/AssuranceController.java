package com.hospital.assurance.controller;

import com.hospital.assurance.model.Assurance;
import com.hospital.assurance.model.TicketModerateur;
import com.hospital.assurance.model.PatientAssurance;
import com.hospital.assurance.service.AssuranceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assurances")
public class AssuranceController {
    @Autowired
    private AssuranceService assuranceService;

    @PostMapping
    public ResponseEntity<Assurance> createAssurance(@RequestBody Assurance assurance) {
        return ResponseEntity.ok(assuranceService.createAssurance(assurance));
    }

    @PostMapping("/ticket-moderateur")
    public ResponseEntity<TicketModerateur> createTicketModerateur(@RequestBody TicketModerateur ticketModerateur) {
        return ResponseEntity.ok(assuranceService.createTicketModerateur(ticketModerateur));
    }

    @PostMapping("/patient-assurance")
    public ResponseEntity<PatientAssurance> assignAssuranceToPatient(@RequestBody PatientAssurance patientAssurance) {
        return ResponseEntity.ok(assuranceService.assignAssuranceToPatient(patientAssurance));
    }

    @GetMapping
    public ResponseEntity<List<Assurance>> getAllAssurances() {
        return ResponseEntity.ok(assuranceService.getAllAssurances());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Assurance> getAssuranceById(@PathVariable Long id) {
        return assuranceService.getAssuranceById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<PatientAssurance>> getAssurancesByPatientId(@PathVariable Long patientId) {
        return ResponseEntity.ok(assuranceService.getAssurancesByPatientId(patientId));
    }

    @GetMapping("/{id}/ticket-moderateurs")
    public ResponseEntity<List<TicketModerateur>> getTicketModerateursByAssuranceId(@PathVariable Long id) {
        return ResponseEntity.ok(assuranceService.getTicketModerateursByAssuranceId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Assurance> updateAssurance(@PathVariable Long id, @RequestBody Assurance assurance) {
        return ResponseEntity.ok(assuranceService.updateAssurance(id, assurance));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssurance(@PathVariable Long id) {
        assuranceService.deleteAssurance(id);
        return ResponseEntity.noContent().build();
    }
}