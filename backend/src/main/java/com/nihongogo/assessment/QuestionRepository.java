package com.nihongogo.assessment;

import com.nihongogo.common.DomainEnums.JlptSectionType;
import com.nihongogo.common.DomainEnums.ReviewStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<QuestionEntity, Long> {
    List<QuestionEntity> findByReviewStatusOrderByIdDesc(ReviewStatus reviewStatus);
    Page<QuestionEntity> findByReviewStatusOrderByIdDesc(ReviewStatus reviewStatus, Pageable pageable);
    Page<QuestionEntity> findByReviewStatusAndJlptSectionTypeOrderByIdDesc(
            ReviewStatus reviewStatus,
            JlptSectionType jlptSectionType,
            Pageable pageable
    );
    long countByReviewStatus(ReviewStatus reviewStatus);
}
