package com.hospital.cash.model;

import com.hospital.facturation.model.Facture;
import com.hospital.patient.model.Patient;
import com.hospital.assurance.model.Assurance;
import com.hospital.config.model.User;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cash_transactions")
public class CashTransaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cash_register_id", nullable = false)
    private CashRegister cashRegister;

    @ManyToOne
    @JoinColumn(name = "facture_id", nullable = false)
    private Facture facture;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "assurance_id")
    private Assurance assurance;

    @ManyToOne
    @JoinColumn(name = "practitioner_id")
    private com.hospital.config.model.User practitioner;

    @Column(name = "amount", nullable = false)
    private Double amount;

    @Column(name = "patient_amount")
    private Double patientAmount;

    @Column(name = "assurance_amount")
    private Double assuranceAmount;

    @Column(name = "payment_method", nullable = false)
    private String paymentMethod; // CASH, CARD, MOBILE

    @Column(name = "transaction_type", nullable = false)
    private String transactionType; // PAYMENT, REFUND

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public CashRegister getCashRegister() { return cashRegister; }
    public void setCashRegister(CashRegister cashRegister) { this.cashRegister = cashRegister; }
    public Facture getFacture() { return facture; }
    public void setFacture(Facture facture) { this.facture = facture; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public Assurance getAssurance() { return assurance; }
    public void setAssurance(Assurance assurance) { this.assurance = assurance; }
    public com.hospital.config.model.User getPractitioner() { return practitioner; }
    public void setPractitioner(com.hospital.config.model.User practitioner) { this.practitioner = practitioner; }
    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }
    public Double getPatientAmount() { return patientAmount; }
    public void setPatientAmount(Double patientAmount) { this.patientAmount = patientAmount; }
    public Double getAssuranceAmount() { return assuranceAmount; }
    public void setAssuranceAmount(Double assuranceAmount) { this.assuranceAmount = assuranceAmount; }
    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public String getTransactionType() { return transactionType; }
    public void setTransactionType(String transactionType) { this.transactionType = transactionType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
