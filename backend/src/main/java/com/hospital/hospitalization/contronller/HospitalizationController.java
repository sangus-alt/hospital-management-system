package com.hospital.hospitalization.controller;

import com.hospital.hospitalization.model.*;
import com.hospital.hospitalization.service.HospitalizationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hospitalization")
public class HospitalizationController {
    @Autowired
    private HospitalizationService hospitalizationService;

    @PostMapping("/room")
    public ResponseEntity<Room> createRoom(@RequestBody Room room) {
        return ResponseEntity.ok(hospitalizationService.createRoom(room));
    }

    @PostMapping("/bed")
    public ResponseEntity<Bed> createBed(@RequestBody Bed bed) {
        return ResponseEntity.ok(hospitalizationService.createBed(bed));
    }

    @PostMapping("/admit")
    public ResponseEntity<Hospitalization> admitPatient(@RequestBody Hospitalization hospitalization, @RequestBody AdmissionForm admissionForm) {
        return ResponseEntity.ok(hospitalizationService.admitPatient(hospitalization, admissionForm));
    }

    @PostMapping("/discharge/{hospitalizationId}")
    public ResponseEntity<Hospitalization> dischargePatient(@PathVariable Long hospitalizationId, @RequestBody DischargeForm dischargeForm) {
        return ResponseEntity.ok(hospitalizationService.dischargePatient(hospitalizationId, dischargeForm));
    }

    @PostMapping("/transfer/{hospitalizationId}")
    public ResponseEntity<Hospitalization> transferPatient(@PathVariable Long hospitalizationId, @RequestBody TransferForm transferForm) {
        return ResponseEntity.ok(hospitalizationService.transferPatient(hospitalizationId, transferForm));
    }

    @PostMapping("/birth-certificate")
    public ResponseEntity<BirthCertificate> createBirthCertificate(@RequestBody BirthCertificate certificate) {
        return ResponseEntity.ok(hospitalizationService.createBirthCertificate(certificate));
    }

    @PostMapping("/death-certificate")
    public ResponseEntity<DeathCertificate> createDeathCertificate(@RequestBody DeathCertificate certificate) {
        return ResponseEntity.ok(hospitalizationService.createDeathCertificate(certificate));
    }

    @PostMapping("/release-form")
    public ResponseEntity<ReleaseForm> createReleaseForm(@RequestBody ReleaseForm releaseForm) {
        return ResponseEntity.ok(hospitalizationService.createReleaseForm(releaseForm));
    }

    @PostMapping("/clinical-document")
    public ResponseEntity<ClinicalDocument> addClinicalDocument(@RequestBody ClinicalDocument document) {
        return ResponseEntity.ok(hospitalizationService.addClinicalDocument(document));
    }

    @GetMapping("/rooms/service/{serviceId}")
    public ResponseEntity<List<Room>> getRoomsByService(@PathVariable Long serviceId) {
        return ResponseEntity.ok(hospitalizationService.getRoomsByService(serviceId));
    }

    @GetMapping("/beds/room/{roomId}")
    public ResponseEntity<List<Bed>> getBedsByRoom(@PathVariable Long roomId) {
        return ResponseEntity.ok(hospitalizationService.getBedsByRoom(roomId));
    }

    @GetMapping("/hospitalization/bed/{bedId}")
    public ResponseEntity<Hospitalization> getHospitalizationByBed(@PathVariable Long bedId) {
        return ResponseEntity.ok(hospitalizationService.getHospitalizationByBed(bedId));
    }
}