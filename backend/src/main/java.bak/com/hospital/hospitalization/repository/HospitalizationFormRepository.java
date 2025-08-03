package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.HospitalizationForm;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HospitalizationFormRepository extends JpaRepository<HospitalizationForm, Long> {
}