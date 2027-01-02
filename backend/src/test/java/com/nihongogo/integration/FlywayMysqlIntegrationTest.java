package com.nihongogo.integration;

import com.nihongogo.auth.UserRepository;
import com.nihongogo.content.CourseRepository;
import com.nihongogo.security.audit.SecurityAuditEventType;
import com.nihongogo.security.audit.SecurityAuditLogRepository;
import com.nihongogo.security.audit.SecurityAuditService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.MySQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Real MySQL 8.0 Integration Test via Testcontainers (Testing Level 6-7).
 * Verifies Flyway V1+V2 migrations, Hibernate ddl-auto=validate, ContentSeeder, and audit persistence.
 * Automatically skips gracefully when Docker is unavailable locally; runs in GitHub Actions CI.
 */
@SpringBootTest
@Testcontainers(disabledWithoutDocker = true)
class FlywayMysqlIntegrationTest {

    @Container
    static final MySQLContainer<?> MYSQL = new MySQLContainer<>("mysql:8.0")
            .withDatabaseName("nihongogo_test")
            .withUsername("testuser")
            .withPassword("testpass");

    @DynamicPropertySource
    static void overrideProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", MYSQL::getJdbcUrl);
        registry.add("spring.datasource.username", MYSQL::getUsername);
        registry.add("spring.datasource.password", MYSQL::getPassword);
        registry.add("app.redis.enabled", () -> "false");
    }

    @Autowired private UserRepository userRepository;
    @Autowired private CourseRepository courseRepository;
    @Autowired private SecurityAuditService auditService;
    @Autowired private SecurityAuditLogRepository auditLogRepository;

    @Test
    void runsFlywayV1AndV2SeedsDemoDataAndPersistsSecurityAuditLogs() {
        assertTrue(userRepository.existsByEmail("learner@nihongogo.local"));
        assertTrue(userRepository.existsByEmail("admin@nihongogo.local"));
        assertFalse(courseRepository.findByIsPublishedTrue().isEmpty());

        long before = auditLogRepository.count();
        auditService.record(
                SecurityAuditEventType.LOGIN_SUCCESS,
                "learner@nihongogo.local",
                null,
                "127.0.0.1",
                "/api/v1/auth/login",
                "Integration test check"
        );
        assertEquals(before + 1, auditLogRepository.count());
    }
}
