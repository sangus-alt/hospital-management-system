package com.hospital.ris.repository;

import com.hospital.ris.model.ImagingType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ImagingTypeRepository extends JpaRepository<ImagingType, Long> {
}