package com.nihongogo.assessment;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionSetItemRepository extends JpaRepository<QuestionSetItemEntity, Long> {
    List<QuestionSetItemEntity> findByQuestionSetIdOrderByDisplayOrderAsc(Long questionSetId);
}
