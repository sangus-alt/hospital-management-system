package com.hospital.hospitalization.repository;

import com.hospital.hospitalization.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoomRepository extends JpaRepository<Room, Long> {
}