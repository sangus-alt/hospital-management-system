package com.hospital.pharmacy.repository;

import com.hospital.pharmacy.model.DrugInteraction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DrugInteractionRepository extends JpaRepository<DrugInteraction, Long> {
    List<DrugInteraction> findByMedicationAIdOrMedicationBId(Long medicationAId, Long medicationBId);
}