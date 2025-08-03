package com.hospital.assurance.repository;

import com.hospital.assurance.model.TicketModerateur;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketModerateurRepository extends JpaRepository<TicketModerateur, Long> {
}