package com.hospital.queue.repository;

import com.hospital.queue.model.QueueNotification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QueueNotificationRepository extends JpaRepository<QueueNotification, Long> {
}