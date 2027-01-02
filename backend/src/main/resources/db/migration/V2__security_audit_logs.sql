-- Flyway V2: Security Audit Logs (Security Level 8/10)
-- Tracks authentication attempts, CAPTCHA failures, logout events, and Admin moderation actions.

CREATE TABLE security_audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL,
    actor_email VARCHAR(255) NULL,
    actor_user_id BIGINT NULL,
    ip_address VARCHAR(64) NULL,
    target_resource VARCHAR(160) NULL,
    details VARCHAR(500) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_audit_event_created (event_type, created_at),
    INDEX idx_audit_actor_email (actor_email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
