package com.nihongogo.microlearning;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserCardReviewLogRepository extends JpaRepository<UserCardReviewLog, Long> {
    long countByUserIdAndScheduledIntervalDaysGreaterThanEqual(Long userId, Integer days);
    long countByUserIdAndScheduledIntervalDaysGreaterThanEqualAndPassedTrue(Long userId, Integer days);
}
