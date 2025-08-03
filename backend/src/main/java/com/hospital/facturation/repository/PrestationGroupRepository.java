package com.hospital.facturation.repository;

import com.hospital.facturation.model.PrestationGroup;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrestationGroupRepository extends JpaRepository<PrestationGroup, Long> {
}