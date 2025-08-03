package com.hospital.dashboard.service;

import com.hospital.dashboard.model.Dashboard;
import com.hospital.dashboard.repository.DashboardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private DashboardRepository dashboardRepository;

    public List<Dashboard> getDashboardsByUserId(Long userId) {
        return dashboardRepository.findByUserId(userId);
    }
}

