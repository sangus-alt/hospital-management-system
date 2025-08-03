package com.hospital.lims.repository;

import com.hospital.lims.model.ReferenceRange;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReferenceRangeRepository extends JpaRepository<ReferenceRange, Long> {
}