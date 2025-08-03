package com.hospital.pharmacy.repository;

import com.hospital.pharmacy.model.Medication;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MedicationRepository extends JpaRepository<Medication, Long> {
}