package com.hospital.lims.model;

import com.hospital.patient.model.Patient;
import com.hospital.config.repository.UserRepository;
import com.hospital.config.model.User;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "lims_exam_orders")
public class ExamOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_number", nullable = false, unique = true)
    private String orderNumber;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "prescriber_id")
    private com.hospital.user.model.User prescriber;

    @ManyToMany
    @JoinTable(
        name = "exam_order_tests",
        joinColumns = @JoinColumn(name = "exam_order_id"),
        inverseJoinColumns = @JoinColumn(name = "test_id")
    )
    private List<Test> tests;

    @Column(name = "status", nullable = false)
    private String status; // PENDING, COMPLETED, CANCELLED

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public com.hospital.user.model.User getPrescriber() { return prescriber; }
    public void setPrescriber(com.hospital.user.model.User prescriber) { this.prescriber = prescriber; }
    public List<Test> getTests() { return tests; }
    public void setTests(List<Test> tests) { this.tests = tests; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
