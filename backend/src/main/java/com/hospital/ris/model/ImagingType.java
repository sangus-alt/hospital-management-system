package com.hospital.ris.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "ris_imaging_types")
public class ImagingType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, unique = true)
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "body_part")
    private String bodyPart;

    @OneToMany(mappedBy = "imagingType", cascade = CascadeType.ALL)
    private List<ImagingExamOrder> examOrders;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getBodyPart() { return bodyPart; }
    public void setBodyPart(String bodyPart) { this.bodyPart = bodyPart; }
    public List<ImagingExamOrder> getExamOrders() { return examOrders; }
    public void setExamOrders(List<ImagingExamOrder> examOrders) { this.examOrders = examOrders; }
}