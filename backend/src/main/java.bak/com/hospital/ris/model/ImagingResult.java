package com.hospital.ris.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ris_imaging_results")
public class ImagingResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "exam_order_id", nullable = false)
    private ImagingExamOrder examOrder;

    @Column(name = "report", nullable = false)
    private String report;

    @Column(name = "annotations")
    private String annotations; // JSON string for image annotations

    @Column(name = "recorded_at", nullable = false)
    private LocalDateTime recordedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public ImagingExamOrder getExamOrder() { return examOrder; }
    public void setExamOrder(ImagingExamOrder examOrder) { this.examOrder = examOrder; }
    public String getReport() { return report; }
    public void setReport(String report) { this.report = report; }
    public String getAnnotations() { return annotations; }
    public void setAnnotations(String annotations) { this.annotations = annotations; }
    public LocalDateTime getRecordedAt() { return recordedAt; }
    public void setRecordedAt(LocalDateTime recordedAt) { this.recordedAt = recordedAt; }
}