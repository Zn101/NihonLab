package com.nihongogo.content;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LearningCardRepository extends JpaRepository<LearningCardEntity, Long> {
    List<LearningCardEntity> findByUnitIdOrderByCardOrderAsc(Long unitId);
}
