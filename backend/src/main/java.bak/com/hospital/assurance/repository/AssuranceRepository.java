package com.hospital.assurance.repository;

import com.hospital.assurance.model.Assurance;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssuranceRepository extends JpaRepository<Assurance, Long> {
}