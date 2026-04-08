package com.campussphere.controller;

import com.campussphere.dto.AddPointsRequest;
import com.campussphere.entity.SilConfig;
import com.campussphere.entity.SilRecord;
import com.campussphere.entity.User;
import com.campussphere.repository.SilConfigRepository;
import com.campussphere.repository.SilRecordRepository;
import com.campussphere.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/sil")
public class SilController {

    private static final Logger log = LoggerFactory.getLogger(SilController.class);
    private final SilRecordRepository silRecordRepository;
    private final SilConfigRepository silConfigRepository;
    private final UserRepository userRepository;

    public SilController(SilRecordRepository silRecordRepository,
                         SilConfigRepository silConfigRepository,
                         UserRepository userRepository) {
        this.silRecordRepository = silRecordRepository;
        this.silConfigRepository = silConfigRepository;
        this.userRepository = userRepository;
    }

    private Long getUserId(Authentication auth) {
        return (Long) auth.getPrincipal();
    }

    // ─── Get SIL points & streak for current user ──────────
    @GetMapping("/points")
    public ResponseEntity<?> getPoints(Authentication auth) {
        Long userId = getUserId(auth);
        List<SilRecord> records = silRecordRepository.findByUserIdOrderByCreatedAtDesc(userId);

        int totalPoints = records.stream().mapToInt(SilRecord::getPoints).sum();

        // Simple streak: count unique dates
        Set<String> seen = new LinkedHashSet<>();
        for (SilRecord r : records) {
            seen.add(r.getDate());
        }
        int streak = seen.size();

        int level = (totalPoints / 100) + 1;

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("totalPoints", totalPoints);
        response.put("streak", streak);
        response.put("level", level);

        return ResponseEntity.ok(response);
    }

    // ─── Get SIL history for current user ───────────────────
    @GetMapping("/history")
    public ResponseEntity<?> getHistory(Authentication auth) {
        Long userId = getUserId(auth);
        List<SilRecord> records = silRecordRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return ResponseEntity.ok(records);
    }

    // ─── Add SIL points ────────────────────────────────────
    @PostMapping("/add-points")
    public ResponseEntity<?> addPoints(Authentication auth, @RequestBody AddPointsRequest req) {
        Long userId = getUserId(auth);
        log.info("Adding points for user ID {}: {} for activity '{}'", userId, req.getPoints(), req.getActivity());

        if (req.getActivity() == null || req.getPoints() == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Activity and points required."));
        }

        // Get config for streak bonus
        List<SilConfig> configs = silConfigRepository.findAll();
        SilConfig config = configs.isEmpty() ? SilConfig.builder()
                .streakEnabled(true).streakBonus(5).build() : configs.get(0);

        int finalPoints = req.getPoints();

        // Apply streak bonus
        long recordCount = silRecordRepository.countByUserId(userId);
        if (Boolean.TRUE.equals(config.getStreakEnabled()) && recordCount >= 3) {
            log.info("Applying streak bonus (+{}) to user ID {}", config.getStreakBonus(), userId);
            finalPoints += config.getStreakBonus();
        }

        SilRecord record = SilRecord.builder()
                .userId(userId)
                .activity(req.getActivity())
                .points(finalPoints)
                .date(LocalDate.now().format(DateTimeFormatter.ofPattern("M/d/yyyy")))
                .type("earn")
                .build();

        record = silRecordRepository.save(record);

        // Get updated total
        int totalPoints = silRecordRepository.sumPointsByUserId(userId);
        int level = (totalPoints / 100) + 1;

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("record", record);
        response.put("totalPoints", totalPoints);
        response.put("level", level);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ─── Leaderboard ────────────────────────────────────────
    @GetMapping("/leaderboard")
    public ResponseEntity<?> leaderboard() {
        List<Object[]> rawBoard = silRecordRepository.findLeaderboard();

        List<Map<String, Object>> ranked = new ArrayList<>();
        int rank = 1;
        for (Object[] row : rawBoard) {
            Long userId = ((Number) row[0]).longValue();
            int totalPoints = ((Number) row[1]).intValue();

            User user = userRepository.findById(userId).orElse(null);
            if (user == null) continue;

            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("id", user.getId());
            entry.put("name", user.getName());
            entry.put("department", user.getDepartment());
            entry.put("avatar", user.getAvatar());
            entry.put("points", totalPoints);
            entry.put("rank", rank++);

            ranked.add(entry);
        }

        return ResponseEntity.ok(ranked);
    }

    // ─── Get SIL config ─────────────────────────────────────
    @GetMapping("/config")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getConfig() {
        List<SilConfig> configs = silConfigRepository.findAll();
        if (configs.isEmpty()) {
            SilConfig newConfig = SilConfig.builder()
                    .basePoints(10)
                    .leadershipMultiplier(1.5)
                    .leadershipEnabled(true)
                    .streakBonus(5)
                    .streakEnabled(true)
                    .build();
            newConfig = silConfigRepository.save(newConfig);
            return ResponseEntity.ok(newConfig);
        }
        return ResponseEntity.ok(configs.get(0));
    }

    // ─── Update SIL config ──────────────────────────────────
    @PutMapping("/config")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateConfig(@RequestBody Map<String, Object> body) {
        log.info("Admin updating SIL configuration");
        List<SilConfig> configs = silConfigRepository.findAll();
        SilConfig config = configs.isEmpty() ? new SilConfig() : configs.get(0);

        if (body.containsKey("basePoints")) config.setBasePoints(((Number) body.get("basePoints")).intValue());
        if (body.containsKey("leadershipMultiplier")) config.setLeadershipMultiplier(((Number) body.get("leadershipMultiplier")).doubleValue());
        if (body.containsKey("leadershipEnabled")) config.setLeadershipEnabled((Boolean) body.get("leadershipEnabled"));
        if (body.containsKey("streakBonus")) config.setStreakBonus(((Number) body.get("streakBonus")).intValue());
        if (body.containsKey("streakEnabled")) config.setStreakEnabled((Boolean) body.get("streakEnabled"));

        config = silConfigRepository.save(config);
        return ResponseEntity.ok(config);
    }
}
