package com.campussphere;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class CampusSphereApplicationTests {

    @Test
    void contextLoads() {
        // Vital to ensure the Spring application context can initialize properly
    }

}
