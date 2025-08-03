package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.ReleaseForm;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReleaseFormRepository extends JpaRepository<ReleaseForm, Long> {
}