package com.hospital.facturation.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "prestations")
public class Prestation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "default_price", nullable = false)
    private Double defaultPrice;

    @Column(name = "supplement")
    private Double supplement;

    @Column(name = "prestation_class", nullable = false)
    private String prestationClass;

    @Column(name = "prestation_type", nullable = false)
    private String prestationType;

    @Column(name = "prestation_family", nullable = false)
    private String prestationFamily;

    @ElementCollection
    @CollectionTable(name = "prestation_services", joinColumns = @JoinColumn(name = "prestation_id"))
    @Column(name = "service_id")
    private List<Long> serviceIds;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Double getDefaultPrice() { return defaultPrice; }
    public void setDefaultPrice(Double defaultPrice) { this.defaultPrice = defaultPrice; }
    public Double getSupplement() { return supplement; }
    public void setSupplement(Double supplement) { this.supplement = supplement; }
    public String getPrestationClass() { return prestationClass; }
    public void setPrestationClass(String prestationClass) { this.prestationClass = prestationClass; }
    public String getPrestationType() { return prestationType; }
    public void setPrestationType(String prestationType) { this.prestationType = prestationType; }
    public String getPrestationFamily() { return prestationFamily; }
    public void setPrestationFamily(String prestationFamily) { this.prestationFamily = prestationFamily; }
    public List<Long> getServiceIds() { return serviceIds; }
    public void setServiceIds(List<Long> serviceIds) { this.serviceIds = serviceIds; }
}