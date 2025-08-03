package com.hospital.hospitalization.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "rooms")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "number", nullable = false)
    private String number;

    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false)
    private com.hospital.queue.model.Service service;

    @Column(name = "type", nullable = false)
    private String type; // SINGLE, DOUBLE, WARD

    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL)
    private List<Bed> beds;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNumber() { return number; }
    public void setNumber(String number) { this.number = number; }
    public com.hospital.queue.model.Service getService() { return service; }
    public void setService(com.hospital.queue.model.Service service) { this.service = service; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public List<Bed> getBeds() { return beds; }
    public void setBeds(List<Bed> beds) { this.beds = beds; }
}