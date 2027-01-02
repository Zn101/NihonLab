package com.nihongogo.content;

import com.nihongogo.common.ApiResponse;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * FR-04, FR-05 / UC-03: Courses, Units, and Learning Cards backed by MySQL.
 */
@RestController
@RequestMapping({"/api/v1/courses", "/api/courses"})
public class ContentController {

    private final CourseRepository courseRepository;
    private final UnitRepository unitRepository;
    private final LearningCardRepository learningCardRepository;

    public ContentController(
            CourseRepository courseRepository,
            UnitRepository unitRepository,
            LearningCardRepository learningCardRepository
    ) {
        this.courseRepository = courseRepository;
        this.unitRepository = unitRepository;
        this.learningCardRepository = learningCardRepository;
    }

    @GetMapping
    @Cacheable("courses")
    public ApiResponse<List<Course>> listCourses() {
        return ApiResponse.ok(courseRepository.findByIsPublishedTrue());
    }

    @GetMapping("/{courseId}/units")
    @Cacheable(value = "units", key = "#courseId")
    public ApiResponse<List<UnitEntity>> listUnits(@PathVariable Long courseId) {
        return ApiResponse.ok(unitRepository.findByCourseIdOrderByUnitNumberAsc(courseId));
    }

    @GetMapping("/units/{unitId}")
    public ApiResponse<Map<String, Object>> getUnitDetail(@PathVariable Long unitId) {
        UnitEntity unit = unitRepository.findById(unitId)
                .orElseThrow(() -> new IllegalArgumentException("Unit not found: " + unitId));
        List<LearningCardEntity> cards = learningCardRepository.findByUnitIdOrderByCardOrderAsc(unitId);
        return ApiResponse.ok(Map.of("unit", unit, "cards", cards));
    }
}
