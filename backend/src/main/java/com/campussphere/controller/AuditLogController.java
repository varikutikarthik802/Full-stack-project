package com.campussphere.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuditLogController {

    private static final Logger log = LoggerFactory.getLogger(AuditLogController.class);
    private static final String CSV_FILE_PATH = "CampusSphere_UserLogs.csv";
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("d/M/yyyy, h:mm:ss a");

    @PostMapping("/audit-log")
    public ResponseEntity<?> saveAuditLog(@RequestBody Map<String, Object> auditData) {
        try {
            log.info("Saving audit log: {}", auditData);

            String action = auditData.get("action") != null ? auditData.get("action").toString() : "unknown";
            String name = auditData.get("name") != null ? auditData.get("name").toString() : "";
            String email = auditData.get("email") != null ? auditData.get("email").toString() : "";
            String role = auditData.get("role") != null ? auditData.get("role").toString() : "";
            String department = auditData.get("department") != null ? auditData.get("department").toString() : "";

            String timestamp = LocalDateTime.now().format(DATE_FORMATTER);

            // Ensure CSV file exists with headers
            ensureCsvFileExists();

            // Append the log entry
            String csvLine = String.format("\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",\"%s\"\n",
                    timestamp, action, name, email, role, department);

            try (FileWriter fw = new FileWriter(CSV_FILE_PATH, true)) {
                fw.write(csvLine);
                fw.flush();
            }

            log.info("Audit log saved successfully");
            return ResponseEntity.ok(Map.of("success", true, "message", "Audit log saved"));

        } catch (Exception e) {
            log.error("Failed to save audit log", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to save audit log", "message", e.getMessage()));
        }
    }

    private void ensureCsvFileExists() throws IOException {
        File file = new File(CSV_FILE_PATH);
        
        // If file doesn't exist, create it with headers
        if (!file.exists()) {
            try (FileWriter fw = new FileWriter(CSV_FILE_PATH)) {
                fw.write("Timestamp,Action,Name,Email,Role,Department\n");
                fw.flush();
            }
            log.info("Created new CSV file: {}", CSV_FILE_PATH);
        }
    }
}
