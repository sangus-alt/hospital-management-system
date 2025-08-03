package com.hospital.certificates.model;

import jakarta.persistence.*;

@Entity
@Table(name = "certificate_templates")
public class CertificateTemplate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "certificate_type", nullable = false)
    private String certificateType; // APTITUDE, SICK_LEAVE, GENERAL

    @Column(name = "default_content", nullable = false)
    private String defaultContent;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCertificateType() { return certificateType; }
    public void setCertificateType(String certificateType) { this.certificateType = certificateType; }
    public String getDefaultContent() { return defaultContent; }
    public void setDefaultContent(String defaultContent) { this.defaultContent = defaultContent; }
}