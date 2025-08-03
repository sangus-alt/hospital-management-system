package com.hospital.dashboard.controller;

import com.hospital.dashboard.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    @Autowired
    private DashboardService dashboardService;

    @PostMapping
    public ResponseEntity<Dashboard> createDashboard(@RequestBody Dashboard dashboard) {
        return ResponseEntity.ok(dashboardService.createDashboard(dashboard));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Dashboard> updateDashboard(@PathVariable Long id, @RequestBody Dashboard dashboard) {
        return ResponseEntity.ok(dashboardService.updateDashboard(id, dashboard));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Dashboard> getDashboardByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(dashboardService.getDashboardByUser(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDashboard(@PathVariable Long id) {
        dashboardRepository.deleteById(id);
        try {
            fabricContract.submitTransaction("logDashboardDeletion",
                id.toString(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return ResponseEntity.ok().build();
    }
}
