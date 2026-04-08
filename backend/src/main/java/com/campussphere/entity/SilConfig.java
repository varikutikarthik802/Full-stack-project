package com.campussphere.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "sil_config")
public class SilConfig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "INT DEFAULT 10")
    private Integer basePoints;

    @Column(columnDefinition = "DOUBLE DEFAULT 1.5")
    private Double leadershipMultiplier;

    @Column(columnDefinition = "BOOLEAN DEFAULT TRUE")
    private Boolean leadershipEnabled;

    @Column(columnDefinition = "INT DEFAULT 5")
    private Integer streakBonus;

    @Column(columnDefinition = "BOOLEAN DEFAULT TRUE")
    private Boolean streakEnabled;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public SilConfig() {}

    public SilConfig(Long id, Integer basePoints, Double leadershipMultiplier, Boolean leadershipEnabled, Integer streakBonus, Boolean streakEnabled, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.basePoints = basePoints;
        this.leadershipMultiplier = leadershipMultiplier;
        this.leadershipEnabled = leadershipEnabled;
        this.streakBonus = streakBonus;
        this.streakEnabled = streakEnabled;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static SilConfigBuilder builder() { return new SilConfigBuilder(); }

    public static class SilConfigBuilder {
        private Long id;
        private Integer basePoints;
        private Double leadershipMultiplier;
        private Boolean leadershipEnabled;
        private Integer streakBonus;
        private Boolean streakEnabled;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public SilConfigBuilder id(Long id) { this.id = id; return this; }
        public SilConfigBuilder basePoints(Integer basePoints) { this.basePoints = basePoints; return this; }
        public SilConfigBuilder leadershipMultiplier(Double leadershipMultiplier) { this.leadershipMultiplier = leadershipMultiplier; return this; }
        public SilConfigBuilder leadershipEnabled(Boolean leadershipEnabled) { this.leadershipEnabled = leadershipEnabled; return this; }
        public SilConfigBuilder streakBonus(Integer streakBonus) { this.streakBonus = streakBonus; return this; }
        public SilConfigBuilder streakEnabled(Boolean streakEnabled) { this.streakEnabled = streakEnabled; return this; }
        public SilConfigBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public SilConfigBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public SilConfig build() {
            return new SilConfig(id, basePoints, leadershipMultiplier, leadershipEnabled, streakBonus, streakEnabled, createdAt, updatedAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getBasePoints() { return basePoints; }
    public void setBasePoints(Integer basePoints) { this.basePoints = basePoints; }
    public Double getLeadershipMultiplier() { return leadershipMultiplier; }
    public void setLeadershipMultiplier(Double leadershipMultiplier) { this.leadershipMultiplier = leadershipMultiplier; }
    public Boolean getLeadershipEnabled() { return leadershipEnabled; }
    public void setLeadershipEnabled(Boolean leadershipEnabled) { this.leadershipEnabled = leadershipEnabled; }
    public Integer getStreakBonus() { return streakBonus; }
    public void setStreakBonus(Integer streakBonus) { this.streakBonus = streakBonus; }
    public Boolean getStreakEnabled() { return streakEnabled; }
    public void setStreakEnabled(Boolean streakEnabled) { this.streakEnabled = streakEnabled; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
