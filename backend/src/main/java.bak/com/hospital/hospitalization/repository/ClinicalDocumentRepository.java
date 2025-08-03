package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.ClinicalDocument;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClinicalDocumentRepository extends JpaRepository<ClinicalDocument, Long> {
}