package com.hospital.consultation.repository;

import com.hospital.consultation.model.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    List<Consultation> findByPatientId(Long patientId);

    @Query("SELECT c FROM Consultation c WHERE c.patient.uniqueId = :uniqueId OR LOWER(c.patient.firstName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR LOWER(c.patient.lastName) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Consultation> searchByPatientCriteria(String uniqueId, String searchTerm);
}