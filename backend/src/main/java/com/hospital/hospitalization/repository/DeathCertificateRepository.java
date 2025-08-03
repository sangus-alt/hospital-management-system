package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.DeathCertificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeathCertificateRepository extends JpaRepository<DeathCertificate, Long> {
}