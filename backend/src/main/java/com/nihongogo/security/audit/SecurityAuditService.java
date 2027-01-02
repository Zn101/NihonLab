package com.nihongogo.security.audit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Records security-sensitive events (auth attempts, CAPTCHA failures, admin actions)
 * to both structured SLF4J logs and the MySQL security_audit_logs table.
 */
@Service
public class SecurityAuditService {

    private static final Logger log = LoggerFactory.getLogger(SecurityAuditService.class);

    private final SecurityAuditLogRepository repository;

    public SecurityAuditService(SecurityAuditLogRepository repository) {
        this.repository = repository;
    }

    public void record(
            SecurityAuditEventType eventType,
            String actorEmail,
            Long actorUserId,
            String ipAddress,
            String targetResource,
            String details
    ) {
        log.info("SECURITY_AUDIT event={} actor={} uid={} ip={} resource={} details={}",
                eventType.name(), actorEmail, actorUserId, ipAddress, targetResource, details);
        try {
            SecurityAuditLogEntity entry = new SecurityAuditLogEntity();
            entry.setEventType(eventType.name());
            entry.setActorEmail(truncate(actorEmail, 255));
            entry.setActorUserId(actorUserId);
            entry.setIpAddress(truncate(ipAddress, 64));
            entry.setTargetResource(truncate(targetResource, 160));
            entry.setDetails(truncate(details, 500));
            repository.save(entry);
        } catch (Exception ex) {
            log.error("Failed to persist security audit log for event={}", eventType.name(), ex);
        }
    }

    private String truncate(String value, int maxLen) {
        if (value == null) return null;
        return value.length() <= maxLen ? value : value.substring(0, maxLen);
    }
}
