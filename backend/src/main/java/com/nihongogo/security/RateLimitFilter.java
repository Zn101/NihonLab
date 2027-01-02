package com.nihongogo.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Per-IP fixed-window rate limiter + anti-AI crawling header (X-Robots-Tag).
 * Uses atomic Redis INCR/EXPIRE when `app.redis.enabled=true`, with seamless in-memory fallback.
 */
@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(RateLimitFilter.class);
    private static final String REDIS_PREFIX = "nihonlab:rl:";

    private final int maxRequestsPerMinute;
    private final int maxAuthRequestsPerMinute;
    private final boolean redisEnabled;
    private final StringRedisTemplate redisTemplate;
    private final Map<String, WindowCounter> counters = new ConcurrentHashMap<>();

    public RateLimitFilter(
            @Value("${app.rate-limit.requests-per-minute:60}") int maxRequestsPerMinute,
            @Value("${app.rate-limit.auth-requests-per-minute:10}") int maxAuthRequestsPerMinute,
            @Value("${app.redis.enabled:false}") boolean redisEnabled,
            ObjectProvider<StringRedisTemplate> redisTemplateProvider
    ) {
        this.maxRequestsPerMinute = maxRequestsPerMinute;
        this.maxAuthRequestsPerMinute = maxAuthRequestsPerMinute;
        this.redisEnabled = redisEnabled;
        this.redisTemplate = redisTemplateProvider.getIfAvailable();
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        response.setHeader("X-Robots-Tag", "noindex, nofollow, noai, noimageai");

        String path = request.getRequestURI();
        boolean isAuthEndpoint = path.startsWith("/api/auth/login")
                || path.startsWith("/api/auth/register")
                || path.startsWith("/api/v1/auth/login")
                || path.startsWith("/api/v1/auth/register");
        int limit = isAuthEndpoint ? maxAuthRequestsPerMinute : maxRequestsPerMinute;

        long nowEpochMinute = Instant.now().getEpochSecond() / 60;
        String clientKey = resolveClientIp(request) + (isAuthEndpoint ? ":auth" : ":api");
        long count = incrementCounter(clientKey, nowEpochMinute);

        response.setHeader("X-RateLimit-Limit", String.valueOf(limit));
        response.setHeader("X-RateLimit-Remaining", String.valueOf(Math.max(0, limit - count)));

        if (count > limit) {
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setHeader("Retry-After", "60");
            response.setContentType("application/json;charset=UTF-8");
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Too many requests. Please slow down and try again in a minute.\"}"
            );
            return;
        }

        filterChain.doFilter(request, response);
    }

    private long incrementCounter(String clientKey, long nowEpochMinute) {
        if (redisEnabled && redisTemplate != null) {
            try {
                String redisKey = REDIS_PREFIX + clientKey + ":" + nowEpochMinute;
                Long count = redisTemplate.opsForValue().increment(redisKey);
                if (count != null && count == 1L) {
                    redisTemplate.expire(redisKey, Duration.ofSeconds(65));
                }
                if (count != null) return count;
            } catch (Exception ex) {
                log.warn("Redis rate limit fallback to local memory: {}", ex.getMessage());
            }
        }
        WindowCounter counter = counters.compute(clientKey, (k, existing) -> {
            if (existing == null || existing.epochMinute != nowEpochMinute) {
                return new WindowCounter(nowEpochMinute, 1);
            }
            return new WindowCounter(nowEpochMinute, existing.count + 1);
        });
        return counter.count;
    }

    private String resolveClientIp(HttpServletRequest request) {
        String cfIp = request.getHeader("CF-Connecting-IP");
        if (cfIp != null && !cfIp.isBlank()) {
            return cfIp.trim();
        }
        String xff = request.getHeader("X-Forwarded-For");
        if (xff != null && !xff.isBlank()) {
            return xff.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }

    private record WindowCounter(long epochMinute, int count) {}
}
