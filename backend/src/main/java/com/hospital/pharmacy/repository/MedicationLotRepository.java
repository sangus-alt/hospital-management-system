package com.hospital.pharmacy.repository;

import com.hospital.pharmacy.model.MedicationLot;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MedicationLotRepository extends JpaRepository<MedicationLot, Long> {
}