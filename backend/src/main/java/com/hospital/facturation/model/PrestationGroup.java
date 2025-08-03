package com.hospital.facturation.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "prestation_groups")
public class PrestationGroup {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "group_price", nullable = false)
    private Double groupPrice;

    @ManyToMany
    @JoinTable(
        name = "prestation_group_items",
        joinColumns = @JoinColumn(name = "group_id"),
        inverseJoinColumns = @JoinColumn(name = "prestation_id")
    )
    private List<Prestation> prestations;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Double getGroupPrice() { return groupPrice; }
    public void setGroupPrice(Double groupPrice) { this.groupPrice = groupPrice; }
    public List<Prestation> getPrestations() { return prestations; }
    public void setPrestations(List<Prestation> prestations) { this.prestations = prestations; }
}