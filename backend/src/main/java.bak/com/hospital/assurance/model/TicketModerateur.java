package com.hospital.assurance.model;

import jakarta.persistence.*;

@Entity
@Table(name = "ticket_moderateurs")
public class TicketModerateur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "assurance_id", nullable = false)
    private Assurance assurance;

    @Column(name = "prestation_type", nullable = false)
    private String prestationType;

    @Column(name = "patient_percentage", nullable = false)
    private Double patientPercentage;

    @Column(name = "assurance_percentage", nullable = false)
    private Double assurancePercentage;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Assurance getAssurance() { return assurance; }
    public void setAssurance(Assurance assurance) { this.assurance = assurance; }
    public String getPrestationType() { return prestationType; }
    public void setPrestationType(String prestationType) { this.prestationType = prestationType; }
    public Double getPatientPercentage() { return patientPercentage; }
    public void setPatientPercentage(Double patientPercentage) { this.patientPercentage = patientPercentage; }
    public Double getAssurancePercentage() { return assurancePercentage; }
    public void setAssurancePercentage(Double assurancePercentage) { this.assurancePercentage = assurancePercentage; }
}