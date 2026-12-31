package com.nihongogo.assessment;

import com.nihongogo.common.DomainEnums.ReviewStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<QuestionEntity, Long> {
    List<QuestionEntity> findByReviewStatusOrderByIdDesc(ReviewStatus reviewStatus);
    long countByReviewStatus(ReviewStatus reviewStatus);
}
