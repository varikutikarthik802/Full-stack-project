package com.campussphere.controller;

import com.campussphere.repository.NotificationRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private static final Logger log = LoggerFactory.getLogger(NotificationController.class);
    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    // ─── Get notifications for current user + global ────────
    @GetMapping
    public ResponseEntity<?> list(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        log.info("Fetching notifications for user ID {}", userId);
        return ResponseEntity.ok(
                notificationRepository.findByUserIdOrUserIdIsNullOrderByCreatedAtDesc(userId));
    }
}
