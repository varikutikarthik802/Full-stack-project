package com.campussphere.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilTest {

    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil(
                "campussphere_super_secret_key_2026_unit_test12345",
                3600000L // 1 hour
        );
    }

    @Test
    void testTokenGenerationAndParsing() {
        Long userId = 42L;
        String role = "admin";

        // Generate
        String token = jwtUtil.generateToken(userId, role);
        assertNotNull(token);
        assertFalse(token.isEmpty());

        // Validate
        assertTrue(jwtUtil.isValid(token));

        // Parse claims
        assertEquals(userId, jwtUtil.getUserId(token));
        assertEquals(role, jwtUtil.getRole(token));
    }

    @Test
    void testInvalidToken() {
        String invalidToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalid.signature";
        assertFalse(jwtUtil.isValid(invalidToken));
    }
}
