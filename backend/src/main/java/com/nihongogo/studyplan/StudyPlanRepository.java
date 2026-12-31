package com.nihongogo.studyplan;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudyPlanRepository extends JpaRepository<StudyPlan, Long> {
    Optional<StudyPlan> findByUserIdAndCourseId(Long userId, Long courseId);
}
