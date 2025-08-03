package com.hospital.ris.model;

import com.hospital.patient.model.Patient;
import com.hospital.config.repository.UserRepository;
import com.hospital.config.model.User;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "ris_exam_orders")
public class ImagingExamOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_number", nullable = false, unique = true)
    private String orderNumber;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "prescriber_id")
    private com.hospital.user.model.User prescriber;

    @ManyToOne
    @JoinColumn(name = "imaging_type_id", nullable = false)
    private ImagingType imagingType;

    @Column(name = "status", nullable = false)
    private String status; // PENDING, IN_PROGRESS, COMPLETED, CANCELLED

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "examOrder", cascade = CascadeType.ALL)
    private List<Image> images;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }
    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public com.hospital.user.model.User getPrescriber() { return prescriber; }
    public void setPrescriber(com.hospital.user.model.User prescriber) { this.prescriber = prescriber; }
    public ImagingType getImagingType() { return imagingType; }
    public void setImagingType(ImagingType imagingType) { this.imagingType = imagingType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public List<Image> getImages() { return images; }
    public void setImages(List<Image> images) { this.images = images; }
}
