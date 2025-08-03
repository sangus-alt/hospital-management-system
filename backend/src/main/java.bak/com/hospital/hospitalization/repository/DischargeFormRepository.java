package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.DischargeForm;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DischargeFormRepository extends JpaRepository<DischargeForm, Long> {
}