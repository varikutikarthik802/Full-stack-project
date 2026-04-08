package com.campussphere.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "sil_records")
public class SilRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String activity;

    @Column(nullable = false)
    private Integer points;

    @Column(nullable = false)
    private String date;

    @Column(nullable = false, columnDefinition = "VARCHAR(10) DEFAULT 'earn'")
    private String type; // "earn", "bonus", "deduct"

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public SilRecord() {}

    public SilRecord(Long id, Long userId, String activity, Integer points, String date, String type, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.userId = userId;
        this.activity = activity;
        this.points = points;
        this.date = date;
        this.type = type;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static SilRecordBuilder builder() { return new SilRecordBuilder(); }

    public static class SilRecordBuilder {
        private Long id;
        private Long userId;
        private String activity;
        private Integer points;
        private String date;
        private String type;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public SilRecordBuilder id(Long id) { this.id = id; return this; }
        public SilRecordBuilder userId(Long userId) { this.userId = userId; return this; }
        public SilRecordBuilder activity(String activity) { this.activity = activity; return this; }
        public SilRecordBuilder points(Integer points) { this.points = points; return this; }
        public SilRecordBuilder date(String date) { this.date = date; return this; }
        public SilRecordBuilder type(String type) { this.type = type; return this; }
        public SilRecordBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public SilRecordBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public SilRecord build() {
            return new SilRecord(id, userId, activity, points, date, type, createdAt, updatedAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getActivity() { return activity; }
    public void setActivity(String activity) { this.activity = activity; }
    public Integer getPoints() { return points; }
    public void setPoints(Integer points) { this.points = points; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
