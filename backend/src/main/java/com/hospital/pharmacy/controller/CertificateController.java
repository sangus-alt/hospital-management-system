package com.hospital.certificates.controller;

import com.hospital.certificates.model.CertificateTemplate;
import com.hospital.certificates.model.MedicalCertificate;
import com.hospital.certificates.service.CertificateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/certificates")
public class CertificateController {
    @Autowired
    private CertificateService certificateService;

    @PostMapping("/certificate")
    public ResponseEntity<MedicalCertificate> createCertificate(@RequestBody MedicalCertificate certificate) {
        return ResponseEntity.ok(certificateService.createCertificate(certificate));
    }

    @PostMapping("/template")
    public ResponseEntity<CertificateTemplate> createTemplate(@RequestBody CertificateTemplate template) {
        return ResponseEntity.ok(certificateService.createTemplate(template));
    }
}