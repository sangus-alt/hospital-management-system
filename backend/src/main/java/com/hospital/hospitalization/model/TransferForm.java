package com.hospital.hospitalization.model;

import jakarta.persistence.*;

@Entity
@Table(name = "transfer_forms")
public class TransferForm {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "hospitalization_id", nullable = false)
    private Hospitalization hospitalization;

    @Column(name = "destination_service_id")
    private Long destinationServiceId;

    @Column(name = "destination_hospital")
    private String destinationHospital;

    @Column(name = "reason", nullable = false)
    private String reason;

    @Column(name = "created_at", nullable = false)
    private java.time.LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Hospitalization getHospitalization() { return hospitalization; }
    public void setHospitalization(Hospitalization hospitalization) { this.hospitalization = hospitalization; }
    public Long getDestinationServiceId() { return destinationServiceId; }
    public void setDestinationServiceId(Long destinationServiceId) { this.destinationServiceId = destinationServiceId; }
    public String getDestinationHospital() { return destinationHospital; }
    public void setDestinationHospital(String destinationHospital) { this.destinationHospital = destinationHospital; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(java.time.LocalDateTime createdAt) { this.createdAt = createdAt; }
}