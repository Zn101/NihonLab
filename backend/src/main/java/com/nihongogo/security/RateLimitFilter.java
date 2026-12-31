package com.nihongogo.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Lightweight per-IP sliding-window rate limiter + anti-AI crawling header (X-Robots-Tag)
 * to block automated bulk scraping without disrupting normal 5-minute study sessions.
 */
@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private final int maxRequestsPerMinute;
    private final int maxAuthRequestsPerMinute;
    private final Map<String, WindowCounter> counters = new ConcurrentHashMap<>();

    public RateLimitFilter(
            @Value("${app.rate-limit.requests-per-minute:60}") int maxRequestsPerMinute,
            @Value("${app.rate-limit.auth-requests-per-minute:10}") int maxAuthRequestsPerMinute
    ) {
        this.maxRequestsPerMinute = maxRequestsPerMinute;
        this.maxAuthRequestsPerMinute = maxAuthRequestsPerMinute;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        // Tell compliant crawlers not to index or train AI on API responses
        response.setHeader("X-Robots-Tag", "noindex, nofollow, noai, noimageai");

        String path = request.getRequestURI();
        boolean isAuthEndpoint = path.startsWith("/api/auth/login") || path.startsWith("/api/auth/register");
        int limit = isAuthEndpoint ? maxAuthRequestsPerMinute : maxRequestsPerMinute;

        String clientKey = resolveClientIp(request) + (isAuthEndpoint ? ":auth" : ":api");
        long nowEpochMinute = Instant.now().getEpochSecond() / 60;

        WindowCounter counter = counters.compute(clientKey, (k, existing) -> {
            if (existing == null || existing.epochMinute != nowEpochMinute) {
                return new WindowCounter(nowEpochMinute, 1);
            }
            return new WindowCounter(nowEpochMinute, existing.count + 1);
        });

        if (counter.count > limit) {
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
