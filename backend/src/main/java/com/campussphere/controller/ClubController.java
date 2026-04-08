package com.campussphere.controller;

import com.campussphere.repository.ClubRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/clubs")
public class ClubController {

    private static final Logger log = LoggerFactory.getLogger(ClubController.class);
    private final ClubRepository clubRepository;

    public ClubController(ClubRepository clubRepository) {
        this.clubRepository = clubRepository;
    }

    // ─── List all clubs ─────────────────────────────────────
    @GetMapping
    public ResponseEntity<?> listAll() {
        log.info("Fetching public list of clubs");
        return ResponseEntity.ok(clubRepository.findAllByOrderByNameAsc());
    }
}
