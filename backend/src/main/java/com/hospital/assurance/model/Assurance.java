package com.hospital.assurance.model;

import com.hospital.patient.model.Patient;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name = "assurances")
public class Assurance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description")
    private String description;

    @OneToMany(mappedBy = "assurance", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TicketModerateur> ticketModerateurs;

    @Column(name = "ticket_moderateur")
    private Double ticketModerateur;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<TicketModerateur> getTicketModerateurs() { return ticketModerateurs; }
    public void setTicketModerateurs(List<TicketModerateur> ticketModerateurs) { this.ticketModerateurs = ticketModerateurs; }
}
