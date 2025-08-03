package com.hospital.lims.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lims_test_results")
public class TestResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "exam_order_id", nullable = false)
    private ExamOrder examOrder;

    @ManyToOne
    @JoinColumn(name = "test_id", nullable = false)
    private Test test;

    @Column(name = "result_value", nullable = false)
    private Double resultValue;

    @Column(name = "status", nullable = false)
    private String status; // NORMAL, ABNORMAL

    @Column(name = "comments")
    private String comments;

    @Column(name = "recorded_at", nullable = false)
    private LocalDateTime recordedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public ExamOrder getExamOrder() { return examOrder; }
    public void setExamOrder(ExamOrder examOrder) { this.examOrder = examOrder; }
    public Test getTest() { return test; }
    public void setTest(Test test) { this.test = test; }
    public Double getResultValue() { return resultValue; }
    public void setResultValue(Double resultValue) { this.resultValue = resultValue; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
    public LocalDateTime getRecordedAt() { return recordedAt; }
    public void setRecordedAt(LocalDateTime recordedAt) { this.recordedAt = recordedAt; }
}