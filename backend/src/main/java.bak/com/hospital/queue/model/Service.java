package com.hospital.queue.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "queue_services")
public class Service {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, unique = true)
    private String name;

    @Column(name = "description")
    private String description;

    @OneToMany(mappedBy = "service", cascade = CascadeType.ALL)
    private List<QueueTicket> tickets;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<QueueTicket> getTickets() { return tickets; }
    public void setTickets(List<QueueTicket> tickets) { this.tickets = tickets; }
}