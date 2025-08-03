package com.hospital.facturation.repository;

import com.hospital.facturation.model.Prestation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrestationRepository extends JpaRepository<Prestation, Long> {
}