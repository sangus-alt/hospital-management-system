package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.Hospitalization;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HospitalizationRepository extends JpaRepository<Hospitalization, Long> {
}