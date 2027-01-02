package com.nihongogo.assessment;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface MistakeReviewRepository extends JpaRepository<MistakeReviewEntity, Long> {
    Optional<MistakeReviewEntity> findByUserIdAndQuestionId(Long userId, Long questionId);
    List<MistakeReviewEntity> findByUserIdAndNextReviewDateLessThanEqualOrderByNextReviewDateAsc(Long userId, LocalDate date);
    List<MistakeReviewEntity> findByUserIdOrderByNextReviewDateAsc(Long userId);
    Page<MistakeReviewEntity> findByUserIdOrderByNextReviewDateAsc(Long userId, Pageable pageable);
}
