package com.campussphere.controller;

import com.campussphere.entity.Event;
import com.campussphere.repository.EventRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private static final Logger log = LoggerFactory.getLogger(EventController.class);
    private final EventRepository eventRepository;

    public EventController(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    // ─── List all events ────────────────────────────────────
    @GetMapping
    public ResponseEntity<?> listAll() {
        return ResponseEntity.ok(eventRepository.findAllByOrderByDateAsc());
    }

    // ─── Create event (admin) ───────────────────────────────
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(@RequestBody Event event) {
        log.info("Admin creating new event: {}", event.getTitle());
        if (event.getParticipants() == null) event.setParticipants(0);
        if (event.getStatus() == null || event.getStatus().isBlank()) event.setStatus("upcoming");
        if (event.getSilPoints() == null) event.setSilPoints(0);
        Event saved = eventRepository.save(event);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ─── Update event (admin) ───────────────────────────────
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
        log.info("Admin updating event ID: {}", id);
        Event event = eventRepository.findById(id).orElse(null);
        if (event == null) {
            log.warn("Update failed: Event not found (ID {})", id);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Event not found."));
        }

        if (updates.containsKey("title")) event.setTitle((String) updates.get("title"));
        if (updates.containsKey("club")) event.setClub((String) updates.get("club"));
        if (updates.containsKey("date")) event.setDate((String) updates.get("date"));
        if (updates.containsKey("time")) event.setTime((String) updates.get("time"));
        if (updates.containsKey("venue")) event.setVenue((String) updates.get("venue"));
        if (updates.containsKey("participants")) event.setParticipants(((Number) updates.get("participants")).intValue());
        if (updates.containsKey("maxParticipants")) event.setMaxParticipants(((Number) updates.get("maxParticipants")).intValue());
        if (updates.containsKey("status")) event.setStatus((String) updates.get("status"));
        if (updates.containsKey("type")) event.setType((String) updates.get("type"));
        if (updates.containsKey("silPoints")) event.setSilPoints(((Number) updates.get("silPoints")).intValue());
        if (updates.containsKey("description")) event.setDescription((String) updates.get("description"));

        Event saved = eventRepository.save(event);
        return ResponseEntity.ok(saved);
    }

    // ─── Toggle event status (admin) ────────────────────────
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> toggleStatus(@PathVariable Long id) {
        log.info("Admin toggling status for event ID: {}", id);
        Event event = eventRepository.findById(id).orElse(null);
        if (event == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Event not found."));
        }

        event.setStatus("active".equals(event.getStatus()) ? "inactive" : "active");
        Event saved = eventRepository.save(event);
        log.info("Event ID {} status toggled to {}", id, event.getStatus());
        return ResponseEntity.ok(saved);
    }
}
