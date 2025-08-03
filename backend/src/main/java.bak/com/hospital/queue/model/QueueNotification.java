package com.hospital.queue.model;

import com.hospital.config.repository.UserRepository;
import com.hospital.config.model.User;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.*;

@Entity
@Table(name = "queue_notifications")
public class QueueNotification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "ticket_id", nullable = false)
    private QueueTicket ticket;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private com.hospital.user.model.User user;

    @Column(name = "message", nullable = false)
    private String message;

    @Column(name = "sent_at", nullable = false)
    private java.time.LocalDateTime sentAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public QueueTicket getTicket() { return ticket; }
    public void setTicket(QueueTicket ticket) { this.ticket = ticket; }
    public com.hospital.user.model.User getUser() { return user; }
    public void setUser(com.hospital.user.model.User user) { this.user = user; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public java.time.LocalDateTime getSentAt() { return sentAt; }
    public void setSentAt(java.time.LocalDateTime sentAt) { this.sentAt = sentAt; }
}
