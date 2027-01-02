package com.nihongogo.security;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.data.redis.core.StringRedisTemplate;

import java.time.Instant;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class TokenRevocationServiceTest {

    @Test
    @SuppressWarnings("unchecked")
    void revokesAndChecksTokensInLocalFallbackMode() {
        ObjectProvider<StringRedisTemplate> emptyProvider = mock(ObjectProvider.class);
        when(emptyProvider.getIfAvailable()).thenReturn(null);

        TokenRevocationService service = new TokenRevocationService(false, emptyProvider);

        assertFalse(service.isRevoked("jti-1"));

        service.revoke("jti-1", Date.from(Instant.now().plusSeconds(300)));
        assertTrue(service.isRevoked("jti-1"));

        // Already-expired token should not be stored as active revocation
        service.revoke("jti-expired", Date.from(Instant.now().minusSeconds(10)));
        assertFalse(service.isRevoked("jti-expired"));
    }
}
