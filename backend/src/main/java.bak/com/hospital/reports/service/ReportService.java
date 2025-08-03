package com.hospital.reports.service;

import com.hospital.hospitalization.model.Hospitalization;
import com.hospital.hospitalization.repository.HospitalizationRepository;
import com.hospital.patient.model.Patient;
import com.hospital.patient.repository.PatientRepository;
import com.hospital.pharmacy.model.Dispensation;
import com.hospital.pharmacy.repository.DispensationRepository;
import com.hospital.reports.model.Report;
import com.hospital.reports.model.ReportTemplate;
import com.hospital.reports.repository.ReportRepository;
import com.hospital.reports.repository.ReportTemplateRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportService {
    @Autowired
    private ReportTemplateRepository templateRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private HospitalizationRepository hospitalizationRepository;

    @Autowired
    private DispensationRepository dispensationRepository;

    @Autowired
    private ObjectMapper objectMapper;

    public ReportTemplate createReportTemplate(ReportTemplate template) {
        template.setCreatedAt(LocalDateTime.now());
        return templateRepository.save(template);
    }

    public ReportTemplate updateReportTemplate(ReportTemplate template) {
        ReportTemplate existing = templateRepository.findById(template.getId())
                .orElseThrow(() -> new RuntimeException("Template not found"));
        existing.setName(template.getName());
        existing.setModule(template.getModule());
        existing.setFields(template.getFields());
        existing.setFilters(template.getFilters());
        existing.setFormat(template.getFormat());
        existing.setCreatedBy(template.getCreatedBy());
        return templateRepository.save(existing);
    }

    public ReportTemplate getReportTemplateById(Long id) {
        return templateRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Template not found"));
    }

    public void deleteReportTemplate(Long id) {
        templateRepository.deleteById(id);
    }

    public Report generateReport(Long templateId, Long userId) {
        ReportTemplate template = templateRepository.findById(templateId)
                .orElseThrow(() -> new RuntimeException("Template not found"));
        String data = generateReportData(template.getModule(), template.getFields(), template.getFilters());
        Report report = new Report();
        report.setTemplate(template);
        report.setData(data);
        report.setGeneratedAt(LocalDateTime.now());
        report.setGeneratedBy(userId);
        return reportRepository.save(report);
    }

    public Report getReportById(Long id) {
        return reportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Report not found"));
    }

    public void deleteReport(Long id) {
        reportRepository.deleteById(id);
    }

    public List<ReportTemplate> getAllTemplates() {
        return templateRepository.findAll();
    }

    public List<Report> getReportsByUser(Long userId) {
        return reportRepository.findAll().stream()
                .filter(r -> r.getGeneratedBy().equals(userId))
                .toList();
    }

    public byte[] exportReport(Long reportId, String format) {
        Report report = getReportById(reportId);
        try {
            switch (format.toUpperCase()) {
                case "PDF":
                    return generatePdf(report);
                case "EXCEL":
                    return generateExcel(report);
                case "CSV":
                    return generateCsv(report);
                default:
                    throw new RuntimeException("Unsupported format: " + format);
            }
        } catch (Exception e) {
            throw new RuntimeException("Error exporting report: " + e.getMessage());
        }
    }

    private byte[] generatePdf(Report report) throws Exception {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(baos);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);
        document.add(new Paragraph("Rapport: " + report.getTemplate().getName()));
        document.add(new Paragraph("Module: " + report.getTemplate().getModule()));
        document.add(new Paragraph("Données: " + report.getData()));
        document.add(new Paragraph("Généré le: " + report.getGeneratedAt().toString()));
        document.close();
        return baos.toByteArray();
    }

    private byte[] generateExcel(Report report) throws Exception {
        Workbook workbook = new XSSFWorkbook();
        var sheet = workbook.createSheet("Report");
        var row = sheet.createRow(0);
        row.createCell(0).setCellValue("Rapport: " + report.getTemplate().getName());
        row.createCell(1).setCellValue("Module: " + report.getTemplate().getModule());
        row = sheet.createRow(1);
        row.createCell(0).setCellValue("Données: " + report.getData());
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        workbook.write(baos);
        workbook.close();
        return baos.toByteArray();
    }

    private byte[] generateCsv(Report report) throws Exception {
        StringBuilder csv = new StringBuilder();
        csv.append("Rapport,Module,Données,Généré le\n");
        csv.append(String.format("%s,%s,%s,%s\n",
                report.getTemplate().getName(),
                report.getTemplate().getModule(),
                report.getData().replace(",", ";"), // Avoid CSV conflicts
                report.getGeneratedAt()));
        return csv.toString().getBytes();
    }

    private String generateReportData(String module, String fields, String filters) {
        try {
            switch (module) {
                case "PATIENT":
                    List<Patient> patients = patientRepository.findAll();
                    return objectMapper.writeValueAsString(patients);
                case "HOSPITALIZATION":
                    List<Hospitalization> hospitalizations = hospitalizationRepository.findAll();
                    return objectMapper.writeValueAsString(hospitalizations);
                case "PHARMACY":
                    List<Dispensation> dispensations = dispensationRepository.findAll();
                    return objectMapper.writeValueAsString(dispensations);
                default:
                    throw new RuntimeException("Unsupported module: " + module);
            }
        } catch (Exception e) {
            throw new RuntimeException("Error generating report data: " + e.getMessage());
        }
    }
}