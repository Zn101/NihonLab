package com.nihongogo.assessment;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionSetRepository extends JpaRepository<QuestionSetEntity, Long> {
    List<QuestionSetEntity> findByIsPublishedTrueOrderByIdAsc();
}
