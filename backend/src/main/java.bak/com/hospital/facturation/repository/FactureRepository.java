package com.hospital.facturation.repository;

import com.hospital.facturation.model.Facture;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface FactureRepository extends JpaRepository<Facture, Long> {
    List<Facture> findByStatusAndCreatedAtBetween(String status, LocalDateTime start, LocalDateTime end);
}