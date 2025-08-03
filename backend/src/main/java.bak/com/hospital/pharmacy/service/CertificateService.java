package com.hospital.certificates.service;

import com.hospital.certificates.model.CertificateTemplate;
import com.hospital.certificates.model.MedicalCertificate;
import com.hospital.certificates.repository.CertificateTemplateRepository;
import com.hospital.certificates.repository.MedicalCertificateRepository;
import com.hospital.patient.repository.PatientRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class CertificateService {
    @Autowired
    private MedicalCertificateRepository certificateRepository;

    @Autowired
    private CertificateTemplateRepository templateRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private Contract fabricContract;

    public MedicalCertificate createCertificate(MedicalCertificate certificate) {
        patientRepository.findById(certificate.getPatient().getId())
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        CertificateTemplate template = templateRepository.findByCertificateType(certificate.getCertificateType());
        if (template != null) {
            certificate.setContent(String.format(template.getDefaultContent(), certificate.getContent()));
        }
        certificate.setCreatedAt(LocalDateTime.now());
        MedicalCertificate savedCertificate = certificateRepository.save(certificate);

        try {
            fabricContract.submitTransaction("logMedicalCertificate",
                savedCertificate.getId().toString(),
                certificate.getPatient().getUniqueId(),
                certificate.getCertificateType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedCertificate;
    }

    public CertificateTemplate createTemplate(CertificateTemplate template) {
        CertificateTemplate savedTemplate = templateRepository.save(template);

        try {
            fabricContract.submitTransaction("logCertificateTemplate",
                savedTemplate.getId().toString(),
                savedTemplate.getCertificateType(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedTemplate;
    }
}