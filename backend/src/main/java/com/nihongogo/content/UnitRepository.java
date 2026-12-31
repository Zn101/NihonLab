package com.nihongogo.content;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UnitRepository extends JpaRepository<UnitEntity, Long> {
    List<UnitEntity> findByCourseIdOrderByUnitNumberAsc(Long courseId);
    Optional<UnitEntity> findByCourseIdAndUnitNumber(Long courseId, Integer unitNumber);
}
