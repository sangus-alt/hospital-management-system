package com.hospital.cash.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import com.hospital.config.model.User;

@Entity
@Table(name = "cash_registers")
public class CashRegister {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, unique = true)
    private String name;

    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false)
    private com.hospital.queue.model.Service service;

    @ManyToOne
    @JoinColumn(name = "cashier_id")
    private com.hospital.config.model.User cashier;

    @Column(name = "status", nullable = false)
    private String status; // OPEN, CLOSED

    @Column(name = "opened_at", nullable = false)
    private LocalDateTime openedAt;

    @Column(name = "closed_at")
    private LocalDateTime closedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public com.hospital.queue.model.Service getService() { return service; }
    public void setService(com.hospital.queue.model.Service service) { this.service = service; }
    public com.hospital.config.model.User getCashier() { return cashier; }
    public void setCashier(com.hospital.config.model.User cashier) { this.cashier = cashier; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getOpenedAt() { return openedAt; }
    public void setOpenedAt(LocalDateTime openedAt) { this.openedAt = openedAt; }
    public LocalDateTime getClosedAt() { return closedAt; }
    public void setClosedAt(LocalDateTime closedAt) { this.closedAt = closedAt; }
}
