package com.hospital.certificates.repository;

import com.hospital.certificates.model.CertificateTemplate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CertificateTemplateRepository extends JpaRepository<CertificateTemplate, Long> {
    CertificateTemplate findByCertificateType(String certificateType);
}