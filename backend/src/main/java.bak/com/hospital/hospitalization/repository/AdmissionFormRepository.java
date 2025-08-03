package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.AdmissionForm;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdmissionFormRepository extends JpaRepository<AdmissionForm, Long> {
}