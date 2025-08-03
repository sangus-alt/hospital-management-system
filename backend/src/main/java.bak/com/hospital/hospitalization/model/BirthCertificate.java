package com.hospital.hospitalization.model;

import jakarta.persistence.*;

@Entity
@Table(name = "birth_certificates")
public class BirthCertificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "hospitalization_id", nullable = false)
    private Hospitalization hospitalization;

    @Column(name = "child_name", nullable = false)
    private String childName;

    @Column(name = "birth_date", nullable = false)
    private java.time.LocalDateTime birthDate;

    @Column(name = "created_at", nullable = false)
    private java.time.LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Hospitalization getHospitalization() { return hospitalization; }
    public void setHospitalization(Hospitalization hospitalization) { this.hospitalization = hospitalization; }
    public String getChildName() { return childName; }
    public void setChildName(String childName) { this.childName = childName; }
    public java.time.LocalDateTime getBirthDate() { return birthDate; }
    public void setBirthDate(java.time.LocalDateTime birthDate) { this.birthDate = birthDate; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(java.time.LocalDateTime createdAt) { this.createdAt = createdAt; }
}