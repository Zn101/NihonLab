package com.nihongogo.security.audit;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SecurityAuditLogRepository extends JpaRepository<SecurityAuditLogEntity, Long> {
    Page<SecurityAuditLogEntity> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
