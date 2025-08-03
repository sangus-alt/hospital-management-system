package com.hospital.reports.controller;

import com.hospital.reports.model.Report;
import com.hospital.reports.model.ReportTemplate;
import com.hospital.reports.service.ReportService;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {
    @Autowired
    private ReportService reportService;

    @Autowired
    private Contract fabricContract;

    /**
     * Créer un modèle de rapport
     */
    @PostMapping("/template")
    public ResponseEntity<ReportTemplate> createReportTemplate(@RequestBody ReportTemplate template) {
        try {
            ReportTemplate savedTemplate = reportService.createReportTemplate(template);
            logToFabric("logReportTemplateCreation", savedTemplate.getId().toString(), savedTemplate.getName());
            return ResponseEntity.ok(savedTemplate);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    /**
     * Mettre à jour un modèle de rapport
     */
    @PutMapping("/template/{id}")
    public ResponseEntity<ReportTemplate> updateReportTemplate(@PathVariable Long id, @RequestBody ReportTemplate template) {
        try {
            template.setId(id);
            ReportTemplate updatedTemplate = reportService.updateReportTemplate(template);
            logToFabric("logReportTemplateUpdate", id.toString(), template.getName());
            return ResponseEntity.ok(updatedTemplate);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    /**
     * Récupérer tous les modèles de rapports
     */
    @GetMapping("/templates")
    public ResponseEntity<List<ReportTemplate>> getAllTemplates() {
        try {
            return ResponseEntity.ok(reportService.getAllTemplates());
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    /**
     * Récupérer un modèle de rapport par ID
     */
    @GetMapping("/template/{id}")
    public ResponseEntity<ReportTemplate> getReportTemplateById(@PathVariable Long id) {
        try {
            ReportTemplate template = reportService.getReportTemplateById(id);
            return ResponseEntity.ok(template);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Supprimer un modèle de rapport
     */
    @DeleteMapping("/template/{id}")
    public ResponseEntity<Void> deleteReportTemplate(@PathVariable Long id) {
        try {
            reportService.deleteReportTemplate(id);
            logToFabric("logReportTemplateDeletion", id.toString(), "");
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Générer un rapport à partir d'un modèle
     */
    @PostMapping("/generate/{templateId}")
    public ResponseEntity<Report> generateReport(@PathVariable Long templateId, @RequestParam Long userId) {
        try {
            Report report = reportService.generateReport(templateId, userId);
            logToFabric("logReportGeneration", report.getId().toString(), report.getTemplate().getName());
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    /**
     * Récupérer tous les rapports générés par un utilisateur
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Report>> getReportsByUser(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(reportService.getReportsByUser(userId));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    /**
     * Récupérer un rapport par ID
     */
    @GetMapping("/report/{id}")
    public ResponseEntity<Report> getReportById(@PathVariable Long id) {
        try {
            Report report = reportService.getReportById(id);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Supprimer un rapport
     */
    @DeleteMapping("/report/{id}")
    public ResponseEntity<Void> deleteReport(@PathVariable Long id) {
        try {
            reportService.deleteReport(id);
            logToFabric("logReportDeletion", id.toString(), "");
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Exporter un rapport dans le format spécifié (PDF, Excel, CSV)
     */
    @GetMapping("/export/{reportId}")
    public ResponseEntity<byte[]> exportReport(@PathVariable Long reportId, @RequestParam String format) {
        try {
            byte[] fileContent = reportService.exportReport(reportId, format);
            String filename = "report_" + reportId + "." + format.toLowerCase();
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                    .contentType(getMediaType(format))
                    .body(fileContent);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    /**
     * Helper method to log actions to Hyperledger Fabric
     */
    private void logToFabric(String eventType, String entityId, String details) {
        try {
            fabricContract.submitTransaction(eventType, entityId, details, LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
    }

    /**
     * Helper method to determine MediaType based on format
     */
    private MediaType getMediaType(String format) {
        switch (format.toUpperCase()) {
            case "PDF":
                return MediaType.APPLICATION_PDF;
            case "EXCEL":
                return MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
            case "CSV":
                return MediaType.TEXT_PLAIN;
            default:
                return MediaType.APPLICATION_OCTET_STREAM;
        }
    }
}