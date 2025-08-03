package com.hospital.dashboard.service;

import com.hospital.dashboard.model.Dashboard;
import com.hospital.dashboard.repository.DashboardRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class DashboardService {
    @Autowired
    private DashboardRepository dashboardRepository;

    @Autowired
    private Contract fabricContract;

    public Dashboard createDashboard(Dashboard dashboard) {
        Dashboard savedDashboard = dashboardRepository.save(dashboard);

        try {
            fabricContract.submitTransaction("logDashboardCreation",
                savedDashboard.getId().toString(),
                savedDashboard.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedDashboard;
    }

    public Dashboard updateDashboard(Long id, Dashboard dashboard) {
        Dashboard existing = dashboardRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Dashboard not found"));
        existing.setName(dashboard.getName());
        existing.setWidgets(dashboard.getWidgets());
        Dashboard updatedDashboard = dashboardRepository.save(existing);

        try {
            fabricContract.submitTransaction("logDashboardUpdate",
                updatedDashboard.getId().toString(),
                updatedDashboard.getName(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedDashboard;
    }

    public Dashboard getDashboardByUser(Long userId) {
        return dashboardRepository.findByUserId(userId);
    }
}