package com.hospital.certificates.service;

import com.hospital.certificates.model.MedicalCertificate;
import com.hospital.certificates.model.CertificateTemplate;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class CertificateService {

    public MedicalCertificate createCertificate(CertificateTemplate template) {
        MedicalCertificate certificate = new MedicalCertificate();
        certificate.setCreatedAt(LocalDateTime.now());
        // Logique pour créer le certificat à partir du template
        return certificate;
    }

    public CertificateTemplate createTemplate(CertificateTemplate template) {
        // Logique pour créer un template
        return template;
    }
}
