package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.TransferForm;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransferFormRepository extends JpaRepository<TransferForm, Long> {
}