package com.hospital.ris.repository;

import com.hospital.ris.model.ImagingResult;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ImagingResultRepository extends JpaRepository<ImagingResult, Long> {
}