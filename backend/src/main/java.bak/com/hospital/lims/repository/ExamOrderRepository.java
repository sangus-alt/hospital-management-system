package com.hospital.lims.repository;

import com.hospital.lims.model.ExamOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExamOrderRepository extends JpaRepository<ExamOrder, Long> {
}