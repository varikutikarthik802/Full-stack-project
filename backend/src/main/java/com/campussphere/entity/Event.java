package com.campussphere.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String club;

    @Column(nullable = false)
    private String date;

    @Column(nullable = false)
    private String time;

    @Column(nullable = false)
    private String venue;

    @Column(nullable = false, columnDefinition = "INT DEFAULT 0")
    private Integer participants;

    @Column(nullable = false)
    private Integer maxParticipants;

    @Column(nullable = false, columnDefinition = "VARCHAR(20) DEFAULT 'upcoming'")
    private String status; // "active", "upcoming", "inactive"

    @Column(nullable = false)
    private String type;

    @Column(columnDefinition = "INT DEFAULT 0")
    private Integer silPoints;

    @Column(columnDefinition = "TEXT")
    private String description;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Event() {}

    public Event(Long id, String title, String club, String date, String time, String venue, Integer participants, Integer maxParticipants, String status, String type, Integer silPoints, String description, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.club = club;
        this.date = date;
        this.time = time;
        this.venue = venue;
        this.participants = participants;
        this.maxParticipants = maxParticipants;
        this.status = status;
        this.type = type;
        this.silPoints = silPoints;
        this.description = description;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static EventBuilder builder() { return new EventBuilder(); }

    public static class EventBuilder {
        private Long id;
        private String title;
        private String club;
        private String date;
        private String time;
        private String venue;
        private Integer participants;
        private Integer maxParticipants;
        private String status;
        private String type;
        private Integer silPoints;
        private String description;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public EventBuilder id(Long id) { this.id = id; return this; }
        public EventBuilder title(String title) { this.title = title; return this; }
        public EventBuilder club(String club) { this.club = club; return this; }
        public EventBuilder date(String date) { this.date = date; return this; }
        public EventBuilder time(String time) { this.time = time; return this; }
        public EventBuilder venue(String venue) { this.venue = venue; return this; }
        public EventBuilder participants(Integer participants) { this.participants = participants; return this; }
        public EventBuilder maxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; return this; }
        public EventBuilder status(String status) { this.status = status; return this; }
        public EventBuilder type(String type) { this.type = type; return this; }
        public EventBuilder silPoints(Integer silPoints) { this.silPoints = silPoints; return this; }
        public EventBuilder description(String description) { this.description = description; return this; }
        public EventBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public EventBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Event build() {
            return new Event(id, title, club, date, time, venue, participants, maxParticipants, status, type, silPoints, description, createdAt, updatedAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getClub() { return club; }
    public void setClub(String club) { this.club = club; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }
    public Integer getParticipants() { return participants; }
    public void setParticipants(Integer participants) { this.participants = participants; }
    public Integer getMaxParticipants() { return maxParticipants; }
    public void setMaxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Integer getSilPoints() { return silPoints; }
    public void setSilPoints(Integer silPoints) { this.silPoints = silPoints; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
