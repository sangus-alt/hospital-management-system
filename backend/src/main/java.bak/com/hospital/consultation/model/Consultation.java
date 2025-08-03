package com.hospital.consultation.model;

import com.hospital.patient.model.Department;
import com.hospital.patient.model.Patient;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "consultations")
public class Consultation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @Column(name = "consultation_type", nullable = false)
    private String consultationType;

    @Column(name = "start_time", nullable = false)
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(name = "doctor_name")
    private String doctorName;

    @Column(name = "accompanying_person_name")
    private String accompanyingPersonName;

    @Column(name = "accompanying_person_phone")
    private String accompanyingPersonPhone;

    @Column(name = "origin")
    private String origin;

    @Column(name = "patient_status")
    private String patientStatus;

    @Column(name = "clinical_document", columnDefinition = "JSONB")
    private String clinicalDocument;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public String getConsultationType() { return consultationType; }
    public void setConsultationType(String consultationType) { this.consultationType = consultationType; }
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }
    public String getDoctorName() { return doctorName; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }
    public String getAccompanyingPersonName() { return accompanyingPersonName; }
    public void setAccompanyingPersonName(String accompanyingPersonName) { this.accompanyingPersonName = accompanyingPersonName; }
    public String getAccompanyingPersonPhone() { return accompanyingPersonPhone; }
    public void setAccompanyingPersonPhone(String accompanyingPersonPhone) { this.accompanyingPersonPhone = accompanyingPersonPhone; }
    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }
    public String getPatientStatus() { return patientStatus; }
    public void setPatientStatus(String patientStatus) { this.patientStatus = patientStatus; }
    public String getClinicalDocument() { return clinicalDocument; }
    public void setClinicalDocument(String clinicalDocument) { this.clinicalDocument = clinicalDocument; }
}