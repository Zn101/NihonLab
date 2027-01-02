package com.nihongogo.studyplan;

import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.ApiResponse;
import com.nihongogo.content.Course;
import com.nihongogo.content.CourseRepository;
import com.nihongogo.microlearning.UserCardReviewLogRepository;
import com.nihongogo.microlearning.UserCardScheduleRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Map;

/**
 * FR-14, FR-15 / UC-11: Study Plan & Progress Dashboard backed by MySQL.
 */
@RestController
@RequestMapping({"/api/v1/study-plan", "/api/study-plan"})
public class StudyPlanController {

    private static final int STARTER_COURSE_HOURS = 30;

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final StudyPlanRepository studyPlanRepository;
    private final UserCardScheduleRepository scheduleRepository;
    private final UserCardReviewLogRepository reviewLogRepository;

    public StudyPlanController(
            UserRepository userRepository,
            CourseRepository courseRepository,
            StudyPlanRepository studyPlanRepository,
            UserCardScheduleRepository scheduleRepository,
            UserCardReviewLogRepository reviewLogRepository
    ) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.studyPlanRepository = studyPlanRepository;
        this.scheduleRepository = scheduleRepository;
        this.reviewLogRepository = reviewLogRepository;
    }

    @PostMapping
    public ApiResponse<Map<String, Object>> upsertStudyPlan(
            Authentication authentication,
            @Valid @RequestBody StudyPlanRequest req
    ) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new SecurityException("User not found"));
        Long courseId = courseRepository.findByIsPublishedTrue().stream()
                .findFirst().map(Course::getId).orElse(1L);

        int daysNeeded = (int) Math.ceil(STARTER_COURSE_HOURS / req.hoursPerDay());
        LocalDate start = req.startDate() != null ? req.startDate() : LocalDate.now(ZoneId.of(user.getTimezone()));
        LocalDate estimatedFinish = start.plusDays(daysNeeded);

        StudyPlan plan = studyPlanRepository.findByUserIdAndCourseId(user.getId(), courseId)
                .orElseGet(() -> {
                    StudyPlan p = new StudyPlan();
                    p.setUserId(user.getId());
                    p.setCourseId(courseId);
                    return p;
                });
        plan.setHoursPerDay(BigDecimal.valueOf(req.hoursPerDay()));
        plan.setStartDate(start);
        plan.setEstimatedFinishDate(estimatedFinish);
        studyPlanRepository.save(plan);

        return ApiResponse.ok(Map.of(
                "planScope", "10-Unit Starter Course (~30h survival foundation)",
                "hoursPerDay", req.hoursPerDay(),
                "startDate", start,
                "estimatedFinishDate", estimatedFinish,
                "estimatedTotalHours", STARTER_COURSE_HOURS
        ));
    }

    @GetMapping("/dashboard")
    public ApiResponse<Map<String, Object>> getDashboardSummary(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new SecurityException("User not found"));
        LocalDate today = LocalDate.now(ZoneId.of(user.getTimezone()));
        long dueCards = scheduleRepository.countByUserIdAndNextReviewDateLessThanEqual(user.getId(), today);

        long total7d = reviewLogRepository.countByUserIdAndScheduledIntervalDaysGreaterThanEqual(user.getId(), 7);
        long passed7d = reviewLogRepository.countByUserIdAndScheduledIntervalDaysGreaterThanEqualAndPassedTrue(user.getId(), 7);
        int retentionPercent = total7d == 0 ? 100 : (int) Math.round((passed7d * 100.0) / total7d);

        return ApiResponse.ok(Map.of(
                "kanaCheckPassed", user.getKanaCheckPassed(),
                "currentUnitOrder", user.getCurrentUnitOrder(),
                "dueReviewCards", dueCards,
                "dailyReviewCap", user.getDailyReviewCap(),
                "delayedRetentionPercent", retentionPercent
        ));
    }

    public record StudyPlanRequest(
            @NotNull @DecimalMin("0.25") @DecimalMax("8.0") Double hoursPerDay,
            LocalDate startDate
    ) {}
}
