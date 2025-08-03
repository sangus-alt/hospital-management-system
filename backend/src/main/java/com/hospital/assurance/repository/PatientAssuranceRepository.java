package com.hospital.assurance.repository;

import com.hospital.assurance.model.PatientAssurance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PatientAssuranceRepository extends JpaRepository<PatientAssurance, Long> {
    List<PatientAssurance> findByPatientId(Long patientId);
}