package com.hospital.pharmacy.model;

import jakarta.persistence.*;

@Entity
@Table(name = "drug_interactions")
public class DrugInteraction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "medication_a_id", nullable = false)
    private Medication medicationA;

    @ManyToOne
    @JoinColumn(name = "medication_b_id", nullable = false)
    private Medication medicationB;

    @Column(name = "description", nullable = false)
    private String description;

    @Column(name = "severity", nullable = false)
    private String severity; // LOW, MODERATE, HIGH

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Medication getMedicationA() { return medicationA; }
    public void setMedicationA(Medication medicationA) { this.medicationA = medicationA; }
    public Medication getMedicationB() { return medicationB; }
    public void setMedicationB(Medication medicationB) { this.medicationB = medicationB; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
}