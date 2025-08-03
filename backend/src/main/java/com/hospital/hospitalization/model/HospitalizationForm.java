package com.hospital.hospitalization.model;

import jakarta.persistence.*;

@Entity
@Table(name = "hospitalization_forms")
public class HospitalizationForm {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "hospitalization_id", nullable = false)
    private Hospitalization hospitalization;

    @Column(name = "summary", nullable = false)
    private String summary;

    @Column(name = "created_at", nullable = false)
    private java.time.LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Hospitalization getHospitalization() { return hospitalization; }
    public void setHospitalization(Hospitalization hospitalization) { this.hospitalization = hospitalization; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(java.time.LocalDateTime createdAt) { this.createdAt = createdAt; }
}