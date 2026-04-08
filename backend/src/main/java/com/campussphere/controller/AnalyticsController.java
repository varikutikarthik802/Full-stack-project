package com.campussphere.controller;

import com.campussphere.entity.User;
import com.campussphere.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.*;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private static final Logger log = LoggerFactory.getLogger(AnalyticsController.class);
    private final UserRepository userRepository;
    private final ClubRepository clubRepository;
    private final EventRepository eventRepository;
    private final SilRecordRepository silRecordRepository;

    public AnalyticsController(UserRepository userRepository,
                               ClubRepository clubRepository,
                               EventRepository eventRepository,
                               SilRecordRepository silRecordRepository) {
        this.userRepository = userRepository;
        this.clubRepository = clubRepository;
        this.eventRepository = eventRepository;
        this.silRecordRepository = silRecordRepository;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAnalytics() {
        log.info("Admin fetching analytics dashboard");
        long totalStudents = userRepository.countByRole("student");
        long activeClubs = clubRepository.count();
        long totalEvents = eventRepository.count();

        // Average SIL points across all students
        int avgSIL = 0;
        try {
            avgSIL = (int) Math.round(silRecordRepository.avgPointsPerUser());
        } catch (Exception ignored) {}

        // Overview stats
        Map<String, Object> overviewStats = new LinkedHashMap<>();
        overviewStats.put("totalStudents", totalStudents);
        overviewStats.put("activeClubs", activeClubs);
        overviewStats.put("totalEvents", totalEvents);
        overviewStats.put("avgSIL", avgSIL);

        // Department stats
        List<User> students = userRepository.findByRole("student");
        Map<String, List<User>> deptGroups = new LinkedHashMap<>();
        for (User s : students) {
            deptGroups.computeIfAbsent(s.getDepartment(), k -> new ArrayList<>()).add(s);
        }

        List<Map<String, Object>> departmentStats = new ArrayList<>();
        for (Map.Entry<String, List<User>> entry : deptGroups.entrySet()) {
            String dept = entry.getKey();
            List<User> deptUsers = entry.getValue();
            List<Long> ids = deptUsers.stream().map(User::getId).toList();

            int totalSil = 0;
            if (!ids.isEmpty()) {
                totalSil = silRecordRepository.sumPointsByUserIdIn(ids);
            }
            int avg = ids.isEmpty() ? 0 : Math.round((float) totalSil / ids.size());

            Map<String, Object> stat = new LinkedHashMap<>();
            stat.put("dept", dept);
            stat.put("participation", deptUsers.size());
            stat.put("avgSIL", avg);
            departmentStats.add(stat);
        }

        // Monthly participation (simplified — same hardcoded data as Node.js)
        List<Map<String, Object>> monthlyParticipation = List.of(
                Map.of("month", "Sep", "students", 120, "events", 8),
                Map.of("month", "Oct", "students", 185, "events", 12),
                Map.of("month", "Nov", "students", 245, "events", 15),
                Map.of("month", "Dec", "students", 200, "events", 10),
                Map.of("month", "Jan", "students", 310, "events", 18),
                Map.of("month", "Feb", "students", 380, "events", 22),
                Map.of("month", "Mar", "students", (int) (totalStudents > 0 ? totalStudents : 420), "events", (int) totalEvents)
        );

        // SIL growth (simplified)
        List<Map<String, Object>> silGrowth = List.of(
                Map.of("month", "Sep", "avgPoints", 45),
                Map.of("month", "Oct", "avgPoints", 78),
                Map.of("month", "Nov", "avgPoints", 112),
                Map.of("month", "Dec", "avgPoints", 135),
                Map.of("month", "Jan", "avgPoints", 178),
                Map.of("month", "Feb", "avgPoints", 210),
                Map.of("month", "Mar", "avgPoints", avgSIL)
        );

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("overviewStats", overviewStats);
        response.put("departmentStats", departmentStats);
        response.put("monthlyParticipation", monthlyParticipation);
        response.put("silGrowth", silGrowth);

        return ResponseEntity.ok(response);
    }
}
