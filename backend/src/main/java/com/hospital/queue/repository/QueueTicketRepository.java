package com.hospital.queue.repository;

import com.hospital.queue.model.QueueTicket;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QueueTicketRepository extends JpaRepository<QueueTicket, Long> {
}