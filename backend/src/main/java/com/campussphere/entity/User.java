package com.campussphere.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "users", uniqueConstraints = @UniqueConstraint(columnNames = "email"))
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role; // "student" or "admin"

    @Column(nullable = false)
    private String department;

    @Column(columnDefinition = "VARCHAR(10) DEFAULT '🎓'")
    private String avatar;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public User() {}

    public User(String name, String email, String password, String role, String department, String avatar) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.department = department;
        this.avatar = avatar;
    }

    public static UserBuilder builder() { return new UserBuilder(); }

    public static class UserBuilder {
        private String name, email, password, role, department, avatar;
        public UserBuilder name(String n) { this.name = n; return this; }
        public UserBuilder email(String e) { this.email = e; return this; }
        public UserBuilder password(String p) { this.password = p; return this; }
        public UserBuilder role(String r) { this.role = r; return this; }
        public UserBuilder department(String d) { this.department = d; return this; }
        public UserBuilder avatar(String a) { this.avatar = a; return this; }
        public User build() { return new User(name, email, password, role, department, avatar); }
    }

    // Manual Getters/Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }
}
