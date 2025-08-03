package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.Bed;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BedRepository extends JpaRepository<Bed, Long> {
}