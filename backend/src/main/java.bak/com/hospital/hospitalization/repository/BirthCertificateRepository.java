package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.BirthCertificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BirthCertificateRepository extends JpaRepository<BirthCertificate, Long> {
}