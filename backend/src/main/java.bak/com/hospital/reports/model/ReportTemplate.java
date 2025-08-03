package com.hospital.reports.model;

import jakarta.persistence.*;

@Entity
@Table(name = "report_templates")
public class ReportTemplate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "module", nullable = false)
    private String module; // PATIENT, HOSPITALIZATION, PHARMACY, etc.

    @Column(name = "fields", nullable = false)
    private String fields; // JSON string of selected fields

    @Column(name = "filters", nullable = false)
    private String filters; // JSON string of filters

    @Column(name = "format", nullable = false)
    private String format; // PDF, EXCEL, CSV

    @Column(name = "created_by", nullable = false)
    private Long createdBy;

    @Column(name = "created_at", nullable = false)
    private java.time.LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getModule() { return module; }
    public void setModule(String module) { this.module = module; }
    public String getFields() { return fields; }
    public void setFields(String fields) { this.fields = fields; }
    public String getFilters() { return filters; }
    public void setFilters(String filters) { this.filters = filters; }
    public String getFormat() { return format; }
    public void setFormat(String format) { this.format = format; }
    public Long getCreatedBy() { return createdBy; }
    public void setCreatedBy(Long createdBy) { this.createdBy = createdBy; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(java.time.LocalDateTime createdAt) { this.createdAt = createdAt; }
}