package com.hospital.certificates.repository;

import com.hospital.certificates.model.MedicalCertificate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicalCertificateRepository extends JpaRepository<MedicalCertificate, Long> {
}


