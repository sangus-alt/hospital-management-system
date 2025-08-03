package com.hospital.hospitalization.model;

import jakarta.persistence.*;

@Entity
@Table(name = "death_certificates")
public class DeathCertificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "hospitalization_id", nullable = false)
    private Hospitalization hospitalization;

    @Column(name = "death_date", nullable = false)
    private java.time.LocalDateTime deathDate;

    @Column(name = "cause", nullable = false)
    private String cause;

    @Column(name = "created_at", nullable = false)
    private java.time.LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Hospitalization getHospitalization() { return hospitalization; }
    public void setHospitalization(Hospitalization hospitalization) { this.hospitalization = hospitalization; }
    public java.time.LocalDateTime getDeathDate() { return deathDate; }
    public void setDeathDate(java.time.LocalDateTime deathDate) { this.deathDate = deathDate; }
    public String getCause() { return cause; }
    public void setCause(String cause) { this.cause = cause; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(java.time.LocalDateTime createdAt) { this.createdAt = createdAt; }
}