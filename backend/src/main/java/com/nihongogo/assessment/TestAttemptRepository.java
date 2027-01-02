package com.nihongogo.assessment;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestAttemptRepository extends JpaRepository<TestAttemptEntity, Long> {
    List<TestAttemptEntity> findByUserIdOrderBySubmittedAtDesc(Long userId);
    Page<TestAttemptEntity> findByUserIdOrderBySubmittedAtDesc(Long userId, Pageable pageable);
}
