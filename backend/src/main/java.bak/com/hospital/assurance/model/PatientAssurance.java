package com.hospital.assurance.model;

import com.hospital.patient.model.Patient;
import jakarta.persistence.*;

@Entity
@Table(name = "patient_assurances")
public class PatientAssurance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "assurance_id")
    private Assurance assurance;

    @Column(name = "assurance_number")
    private String assuranceNumber;

    @ManyToOne
    @JoinColumn(name = "ticket_moderateur_id")
    private TicketModerateur ticketModerateur;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public Assurance getAssurance() { return assurance; }
    public void setAssurance(Assurance assurance) { this.assurance = assurance; }
    public String getAssuranceNumber() { return assuranceNumber; }
    public void setAssuranceNumber(String assuranceNumber) { this.assuranceNumber = assuranceNumber; }
    public TicketModerateur getTicketModerateur() { return ticketModerateur; }
    public void setTicketModerateur(TicketModerateur ticketModerateur) { this.ticketModerateur = ticketModerateur; }
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
}