package com.campussphere.controller;

import com.campussphere.dto.*;
import com.campussphere.entity.User;
import com.campussphere.repository.UserRepository;
import com.campussphere.security.JwtUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger log = LoggerFactory.getLogger(AuthController.class);
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    private UserDto toDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .department(user.getDepartment())
                .avatar(user.getAvatar())
                .build();
    }

    // ─── Register ───────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        log.info("Attempting registration for email: {}", req.getEmail());
        if (req.getName() == null || req.getEmail() == null ||
            req.getPassword() == null || req.getDepartment() == null) {
            log.warn("Registration rejected: Missing fields");
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "All fields are required."));
        }

        String email = req.getEmail().toLowerCase().trim();

        if (userRepository.existsByEmail(email)) {
            log.warn("Registration rejected: Email already exists ({})", email);
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "An account with this email already exists."));
        }

        String role = (req.getRole() != null && !req.getRole().isBlank()) ? req.getRole() : "student";

        User user = User.builder()
                .name(req.getName())
                .email(email)
                .password(passwordEncoder.encode(req.getPassword()))
                .role(role)
                .department(req.getDepartment())
                .avatar("admin".equals(role) ? "👩‍💼" : "🎓")
                .build();

        user = userRepository.save(user);
        String token = jwtUtil.generateToken(user.getId(), user.getRole());

        log.info("User registered successfully: ID {}", user.getId());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(AuthResponse.builder()
                        .success(true)
                        .token(token)
                        .user(toDto(user))
                        .build());
    }

    // ─── Login ──────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        if (req.getEmail() == null || req.getPassword() == null) {
            log.warn("Login rejected: Missing email or password");
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Email and password are required."));
        }

        String email = req.getEmail().toLowerCase().trim();
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            log.warn("Login failed: Unknown email ({})", email);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "No account found with this email."));
        }

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            log.warn("Login failed: Incorrect password for user ID {}", user.getId());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Incorrect password. Please try again."));
        }

        String token = jwtUtil.generateToken(user.getId(), user.getRole());
        log.info("Login successful: User ID {}", user.getId());

        return ResponseEntity.ok(AuthResponse.builder()
                .success(true)
                .token(token)
                .user(toDto(user))
                .build());
    }

    // ─── Reset Password ─────────────────────────────────────
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest req) {
        if (req.getEmail() == null || req.getNewPassword() == null) {
            log.warn("Reset password rejected: Missing fields");
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Email and new password are required."));
        }

        String email = req.getEmail().toLowerCase().trim();
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            log.warn("Reset password failed: Unknown email ({})", email);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No account found with this email."));
        }

        user.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("success", true));
    }

    // ─── Get Current User ───────────────────────────────────
    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "User not found."));
        }

        return ResponseEntity.ok(Map.of("user", toDto(user)));
    }
}
