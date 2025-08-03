package com.hospital.cash.repository;

import com.hospital.cash.model.CashReport;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CashReportRepository extends JpaRepository<CashReport, Long> {
}