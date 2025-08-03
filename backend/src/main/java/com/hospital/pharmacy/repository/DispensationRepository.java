package com.hospital.pharmacy.repository;

import com.hospital.pharmacy.model.Dispensation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DispensationRepository extends JpaRepository<Dispensation, Long> {
}