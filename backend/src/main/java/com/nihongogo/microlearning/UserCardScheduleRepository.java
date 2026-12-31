package com.nihongogo.microlearning;

import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface UserCardScheduleRepository extends JpaRepository<UserCardSchedule, Long> {
    Optional<UserCardSchedule> findByUserIdAndCardId(Long userId, Long cardId);
    long countByUserIdAndNextReviewDateLessThanEqual(Long userId, LocalDate date);
    List<UserCardSchedule> findByUserIdAndNextReviewDateLessThanEqualOrderByNextReviewDateAsc(Long userId, LocalDate date);
}
