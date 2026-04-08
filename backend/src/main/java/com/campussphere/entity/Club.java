package com.campussphere.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "clubs")
public class Club {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(columnDefinition = "VARCHAR(10) DEFAULT '🎯'")
    private String icon;

    @Column(columnDefinition = "INT DEFAULT 0")
    private Integer members;

    @Column(nullable = false)
    private Integer seats;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "VARCHAR(10) DEFAULT '#6366f1'")
    private String color;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Club() {}

    public Club(Long id, String name, String category, String icon, Integer members, Integer seats, String description, String color, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.icon = icon;
        this.members = members;
        this.seats = seats;
        this.description = description;
        this.color = color;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static ClubBuilder builder() { return new ClubBuilder(); }

    public static class ClubBuilder {
        private Long id;
        private String name;
        private String category;
        private String icon;
        private Integer members;
        private Integer seats;
        private String description;
        private String color;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public ClubBuilder id(Long id) { this.id = id; return this; }
        public ClubBuilder name(String name) { this.name = name; return this; }
        public ClubBuilder category(String category) { this.category = category; return this; }
        public ClubBuilder icon(String icon) { this.icon = icon; return this; }
        public ClubBuilder members(Integer members) { this.members = members; return this; }
        public ClubBuilder seats(Integer seats) { this.seats = seats; return this; }
        public ClubBuilder description(String description) { this.description = description; return this; }
        public ClubBuilder color(String color) { this.color = color; return this; }
        public ClubBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public ClubBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Club build() {
            return new Club(id, name, category, icon, members, seats, description, color, createdAt, updatedAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
    public Integer getMembers() { return members; }
    public void setMembers(Integer members) { this.members = members; }
    public Integer getSeats() { return seats; }
    public void setSeats(Integer seats) { this.seats = seats; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
