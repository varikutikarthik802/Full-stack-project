package com.campussphere.config;

import com.campussphere.entity.*;
import com.campussphere.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final ClubRepository clubRepository;
    private final SilRecordRepository silRecordRepository;
    private final SilConfigRepository silConfigRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      EventRepository eventRepository,
                      ClubRepository clubRepository,
                      SilRecordRepository silRecordRepository,
                      SilConfigRepository silConfigRepository,
                      NotificationRepository notificationRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.clubRepository = clubRepository;
        this.silRecordRepository = silRecordRepository;
        this.silConfigRepository = silConfigRepository;
        this.notificationRepository = notificationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Only seed if the DB is empty
        if (userRepository.count() > 0) {
            log.info("Database already seeded — skipping init process.");
            return;
        }

        log.info("Seeding database with sample entities...");

        String studentHash = passwordEncoder.encode("campus123");
        String adminHash = passwordEncoder.encode("admin123");

        // ─── Users ────────────────────────────────────────────
        User arjun = userRepository.save(User.builder()
                .name("Arjun Mehta").email("arjun@campus.edu").password(studentHash)
                .role("student").department("Computer Science").avatar("🎓").build());

        User priya = userRepository.save(User.builder()
                .name("Dr. Priya Sharma").email("priya@campus.edu").password(adminHash)
                .role("admin").department("Administration").avatar("👩‍💼").build());

        // Extra leaderboard users
        Object[][] leaderboardUsers = {
                {"Sneha Patel", "Electronics", "⚡", 230},
                {"Rahul Verma", "Mechanical", "🔧", 210},
                {"Priya Singh", "Information Tech", "🌟", 195},
                {"Vikram Joshi", "Civil", "🏗️", 180},
                {"Ananya Gupta", "Computer Science", "💡", 165},
                {"Rohan Kapoor", "Electrical", "⚙️", 150},
                {"Meera Reddy", "Biotech", "🧬", 140},
                {"Karan Nair", "Chemical", "🧪", 125},
                {"Diya Sharma", "Architecture", "🏛️", 110},
        };

        for (Object[] lb : leaderboardUsers) {
            String name = (String) lb[0];
            String dept = (String) lb[1];
            String avatar = (String) lb[2];
            int pts = (int) lb[3];
            
            // Join name parts with dot to avoid collision (e.g. priya.sharma vs priya.singh)
            String email = name.toLowerCase().replace(" ", ".") + "@campus.edu";

            User u = userRepository.save(User.builder()
                    .name(name).email(email).password(studentHash)
                    .role("student").department(dept).avatar(avatar).build());

            silRecordRepository.save(SilRecord.builder()
                    .userId(u.getId()).activity("Semester activities")
                    .points(pts).date("2026-03-01").type("earn").build());
        }

        log.info("Users seeded successfully.");

        // ─── Arjun's SIL records ──────────────────────────────
        Object[][] arjunHistory = {
                {"Hackathon 2026 Registration", 25, "2026-03-01"},
                {"Photo Walk Attendance", 15, "2026-02-28"},
                {"Open Mic Night", 10, "2026-02-25"},
                {"Coding Club Weekly Meet", 10, "2026-02-22"},
                {"Robotics Workshop", 20, "2026-02-20"},
                {"Debate Practice", 10, "2026-02-18"},
                {"Sports Day Participation", 20, "2026-02-15"},
                {"Literary Fest Volunteering", 15, "2026-02-12"},
                {"Startup Workshop", 25, "2026-02-10"},
                {"Music Jam Session", 10, "2026-02-08"},
        };

        for (Object[] h : arjunHistory) {
            silRecordRepository.save(SilRecord.builder()
                    .userId(arjun.getId())
                    .activity((String) h[0])
                    .points((int) h[1])
                    .date((String) h[2])
                    .type("earn").build());
        }
        log.info("SIL records seeded successfully.");

        // ─── Clubs ────────────────────────────────────────────
        clubRepository.saveAll(List.of(
                Club.builder().name("Coding Club").category("Technical").icon("💻").members(124).seats(150).description("Build projects, compete in hackathons, and level up your coding skills.").color("#6366f1").build(),
                Club.builder().name("Robotics Society").category("Technical").icon("🤖").members(89).seats(100).description("Design, build, and program robots for national competitions.").color("#8b5cf6").build(),
                Club.builder().name("Literary Circle").category("Cultural").icon("📚").members(67).seats(80).description("Explore literature, creative writing, and spoken word poetry.").color("#ec4899").build(),
                Club.builder().name("Photography Club").category("Creative").icon("📷").members(93).seats(100).description("Capture moments, learn editing, and exhibit your best shots.").color("#f59e0b").build(),
                Club.builder().name("Debate Society").category("Cultural").icon("🎤").members(56).seats(60).description("Sharpen rhetoric, participate in MUNs, and win debates.").color("#10b981").build(),
                Club.builder().name("Music Band").category("Creative").icon("🎵").members(45).seats(50).description("Jam sessions, live performances, and music production.").color("#f43f5e").build(),
                Club.builder().name("Sports Council").category("Sports").icon("⚽").members(200).seats(250).description("Organize inter-college tournaments and promote fitness.").color("#0ea5e9").build(),
                Club.builder().name("Entrepreneurship Cell").category("Technical").icon("🚀").members(112).seats(130).description("Launch startups, attend boot camps, and pitch ideas.").color("#7c3aed").build(),
                Club.builder().name("Dance Crew").category("Creative").icon("💃").members(78).seats(80).description("Contemporary, hip-hop, classical — express through movement.").color("#e11d48").build()
        ));
        log.info("Clubs seeded successfully.");

        // ─── Events ───────────────────────────────────────────
        eventRepository.saveAll(List.of(
                Event.builder().title("Hackathon 2026").club("Coding Club").date("2026-03-15").time("09:00 AM").venue("Auditorium A").participants(87).maxParticipants(120).status("active").type("Competition").silPoints(25).description("Annual 24-hour hackathon. Build solutions to real-world problems.").build(),
                Event.builder().title("RoboWars").club("Robotics Society").date("2026-03-20").time("10:00 AM").venue("Lab Complex").participants(45).maxParticipants(60).status("active").type("Competition").silPoints(30).description("Battle your bots in the ultimate robot combat arena.").build(),
                Event.builder().title("Open Mic Night").club("Literary Circle").date("2026-03-12").time("06:00 PM").venue("Central Lawn").participants(32).maxParticipants(50).status("active").type("Cultural").silPoints(10).description("Share poetry, stories, and spoken word under the stars.").build(),
                Event.builder().title("Photo Walk").club("Photography Club").date("2026-03-18").time("04:00 PM").venue("Heritage Block").participants(28).maxParticipants(40).status("active").type("Workshop").silPoints(15).description("Explore campus through your lens with guided photography.").build(),
                Event.builder().title("Annual Debate").club("Debate Society").date("2026-04-01").time("02:00 PM").venue("Seminar Hall").participants(20).maxParticipants(30).status("upcoming").type("Competition").silPoints(20).description("Inter-departmental debate championship.").build(),
                Event.builder().title("Battle of Bands").club("Music Band").date("2026-04-05").time("07:00 PM").venue("Open Air Theatre").participants(40).maxParticipants(80).status("upcoming").type("Cultural").silPoints(15).description("Bands compete for the golden mic trophy.").build(),
                Event.builder().title("Cricket Premier League").club("Sports Council").date("2026-03-25").time("08:00 AM").venue("Main Ground").participants(160).maxParticipants(200).status("active").type("Sports").silPoints(20).description("Inter-department cricket tournament. May the best team win!").build(),
                Event.builder().title("Startup Pitch Day").club("Entrepreneurship Cell").date("2026-04-10").time("11:00 AM").venue("Innovation Hub").participants(35).maxParticipants(50).status("upcoming").type("Workshop").silPoints(25).description("Pitch your startup idea to industry mentors and investors.").build()
        ));
        log.info("Events seeded successfully.");

        // ─── Notifications (global) ───────────────────────────
        notificationRepository.saveAll(List.of(
                Notification.builder().userId(null).title("Hackathon 2026 Starts Tomorrow!").message("Don't forget to bring your laptop and charger.").time("2 hours ago").type("event").read(false).build(),
                Notification.builder().userId(null).title("You earned 25 SIL Points!").message("Points added for Hackathon Registration.").time("1 day ago").type("sil").read(false).build(),
                Notification.builder().userId(null).title("New Event: Battle of Bands").message("Music Band just announced a new event. Register now!").time("2 days ago").type("event").read(true).build(),
                Notification.builder().userId(null).title("Streak Bonus! 🔥").message("You've maintained a 5-day activity streak. +5 bonus SIL!").time("3 days ago").type("achievement").read(true).build(),
                Notification.builder().userId(null).title("Leaderboard Update").message("You moved up to Rank #1 in the SIL leaderboard!").time("4 days ago").type("sil").read(true).build()
        ));
        log.info("Notifications seeded successfully.");

        // ─── SIL Config ───────────────────────────────────────
        silConfigRepository.save(SilConfig.builder()
                .basePoints(10)
                .leadershipMultiplier(1.5)
                .leadershipEnabled(true)
                .streakBonus(5)
                .streakEnabled(true)
                .build());
        log.info("SIL config seeded successfully.");

        log.info("Init procedure complete.");
    }
}
