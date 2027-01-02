package com.nihongogo.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Server-side JWT logout revocation blocklist keyed by token `jti` (Security Level 6-8).
 * Backed by Redis 7 when `app.redis.enabled=true`, with automatic in-memory TTL fallback.
 */
@Service
public class TokenRevocationService {

    private static final Logger log = LoggerFactory.getLogger(TokenRevocationService.class);
    private static final String KEY_PREFIX = "nihonlab:jwt:revoked:";

    private final boolean redisEnabled;
    private final StringRedisTemplate redisTemplate;
    private final Map<String, Instant> localBlocklist = new ConcurrentHashMap<>();

    public TokenRevocationService(
            @Value("${app.redis.enabled:false}") boolean redisEnabled,
            ObjectProvider<StringRedisTemplate> redisTemplateProvider
    ) {
        this.redisEnabled = redisEnabled;
        this.redisTemplate = redisTemplateProvider.getIfAvailable();
    }

    public void revoke(String jti, Date expiresAt) {
        if (jti == null || jti.isBlank()) return;
        Instant exp = expiresAt != null ? expiresAt.toInstant() : Instant.now().plus(Duration.ofHours(24));
        Duration ttl = Duration.between(Instant.now(), exp);
        if (ttl.isNegative() || ttl.isZero()) return;

        if (redisEnabled && redisTemplate != null) {
            try {
                redisTemplate.opsForValue().set(KEY_PREFIX + jti, "1", ttl);
                return;
            } catch (Exception ex) {
                log.warn("Redis unavailable during token revocation; falling back to local blocklist: {}", ex.getMessage());
            }
        }
        pruneExpiredLocal();
        localBlocklist.put(jti, exp);
    }

    public boolean isRevoked(String jti) {
        if (jti == null || jti.isBlank()) return false;
        if (redisEnabled && redisTemplate != null) {
            try {
                Boolean exists = redisTemplate.hasKey(KEY_PREFIX + jti);
                if (Boolean.TRUE.equals(exists)) return true;
            } catch (Exception ex) {
                log.warn("Redis unavailable during token check; checking local blocklist: {}", ex.getMessage());
            }
        }
        Instant exp = localBlocklist.get(jti);
        if (exp == null) return false;
        if (Instant.now().isAfter(exp)) {
            localBlocklist.remove(jti);
            return false;
        }
        return true;
    }

    private void pruneExpiredLocal() {
        Instant now = Instant.now();
        localBlocklist.entrySet().removeIf(e -> now.isAfter(e.getValue()));
    }
}
