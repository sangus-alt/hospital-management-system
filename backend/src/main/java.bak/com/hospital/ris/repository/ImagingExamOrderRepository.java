package com.hospital.ris.repository;

import com.hospital.ris.model.ImagingExamOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ImagingExamOrderRepository extends JpaRepository<ImagingExamOrder, Long> {
}