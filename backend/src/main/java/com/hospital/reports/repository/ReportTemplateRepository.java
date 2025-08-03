package com.hospital.reports.repository;

import com.hospital.reports.model.ReportTemplate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReportTemplateRepository extends JpaRepository<ReportTemplate, Long> {
}