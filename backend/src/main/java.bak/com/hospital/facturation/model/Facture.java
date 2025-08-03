package com.hospital.facturation.model;

import com.hospital.patient.model.Patient;
import com.hospital.assurance.model.PatientAssurance;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "factures")
public class Facture {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "facture_number", nullable = false, unique = true)
    private String factureNumber;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @Column(name = "praticien_name", nullable = false)
    private String praticienName;

    @ManyToOne
    @JoinColumn(name = "primary_assurance_id")
    private PatientAssurance primaryAssurance;

    @ManyToOne
    @JoinColumn(name = "complementary_assurance_id")
    private PatientAssurance complementaryAssurance;

    @ElementCollection
    @CollectionTable(name = "facture_prestations", joinColumns = @JoinColumn(name = "facture_id"))
    @Column(name = "prestation_id")
    private List<Long> prestationIds;

    @ElementCollection
    @CollectionTable(name = "facture_prestation_groups", joinColumns = @JoinColumn(name = "facture_id"))
    @Column(name = "group_id")
    private List<Long> prestationGroupIds;

    @Column(name = "total_amount", nullable = false)
    private Double totalAmount;

    @Column(name = "patient_amount")
    private Double patientAmount;

    @Column(name = "assurance_amount")
    private Double assuranceAmount;

    @Column(name = "remaining_amount")
    private Double remainingAmount;

    @Column(name = "status", nullable = false)
    private String status; // DRAFT, VERIFIED, VALIDATED, PAID, CANCELLED

    @Column(name = "cashier_name")
    private String cashierName;

    @Column(name = "additional_info")
    private String additionalInfo;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "amount")
    private double amount;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFactureNumber() { return factureNumber; }
    public void setFactureNumber(String factureNumber) { this.factureNumber = factureNumber; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public String getPraticienName() { return praticienName; }
    public void setPraticienName(String praticienName) { this.praticienName = praticienName; }
    public PatientAssurance getPrimaryAssurance() { return primaryAssurance; }
    public void setPrimaryAssurance(PatientAssurance primaryAssurance) { this.primaryAssurance = primaryAssurance; }
    public PatientAssurance getComplementaryAssurance() { return complementaryAssurance; }
    public void setComplementaryAssurance(PatientAssurance complementaryAssurance) { this.complementaryAssurance = complementaryAssurance; }
    public List<Long> getPrestationIds() { return prestationIds; }
    public void setPrestationIds(List<Long> prestationIds) { this.prestationIds = prestationIds; }
    public List<Long> getPrestationGroupIds() { return prestationGroupIds; }
    public void setPrestationGroupIds(List<Long> prestationGroupIds) { this.prestationGroupIds = prestationGroupIds; }
    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }
    public Double getPatientAmount() { return patientAmount; }
    public void setPatientAmount(Double patientAmount) { this.patientAmount = patientAmount; }
    public Double getAssuranceAmount() { return assuranceAmount; }
    public void setAssuranceAmount(Double assuranceAmount) { this.assuranceAmount = assuranceAmount; }
    public Double getRemainingAmount() { return remainingAmount; }
    public void setRemainingAmount(Double remainingAmount) { this.remainingAmount = remainingAmount; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getCashierName() { return cashierName; }
    public void setCashierName(String cashierName) { this.cashierName = cashierName; }
    public String getAdditionalInfo() { return additionalInfo; }
    public void setAdditionalInfo(String additionalInfo) { this.additionalInfo = additionalInfo; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
