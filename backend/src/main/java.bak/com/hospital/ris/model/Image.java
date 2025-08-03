package com.hospital.ris.model;

import jakarta.persistence.*;

@Entity
@Table(name = "ris_images")
public class Image {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "exam_order_id", nullable = false)
    private ImagingExamOrder examOrder;

    @Column(name = "file_path", nullable = false)
    private String filePath;

    @Column(name = "file_type", nullable = false)
    private String fileType; // DICOM, PNG, JPG, JPEG, GIF

    @Column(name = "dicom_metadata")
    private String dicomMetadata; // JSON string for DICOM tags

    @Column(name = "uploaded_at", nullable = false)
    private java.time.LocalDateTime uploadedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public ImagingExamOrder getExamOrder() { return examOrder; }
    public void setExamOrder(ImagingExamOrder examOrder) { this.examOrder = examOrder; }
    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }
    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }
    public String getDicomMetadata() { return dicomMetadata; }
    public void setDicomMetadata(String dicomMetadata) { this.dicomMetadata = dicomMetadata; }
    public java.time.LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(java.time.LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
}