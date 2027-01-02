package com.nihongogo.admin;

import com.nihongogo.common.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Thin REST controller for Admin AI Question Generation, Paginated Review Queue, Audit Logs, and Pilot Metrics.
 * Dual-mapped to /api/v1/admin (canonical) and /api/admin (backward-compatible).
 */
@RestController
@RequestMapping({"/api/v1/admin", "/api/admin"})
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/units/{unitId}/generate-questions")
    public ApiResponse<Map<String, Object>> generateAiQuestions(
            Authentication authentication,
            @PathVariable Long unitId,
            @RequestParam(defaultValue = "GRAMMAR") String sectionType
    ) throws Exception {
        return ApiResponse.ok(adminService.generateAiQuestion(authentication.getName(), unitId, sectionType));
    }

    @GetMapping("/review-queue")
    public ApiResponse<Map<String, Object>> listPendingReviewQuestions(
            @RequestParam(defaultValue = "PENDING_REVIEW") String status,
            @RequestParam(required = false) String section,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) throws Exception {
        return ApiResponse.ok(adminService.listReviewQueue(status, section, page, size));
    }

    @PostMapping("/questions/{questionId}/approve")
    public ApiResponse<Map<String, Object>> approveQuestion(
            Authentication authentication,
            @PathVariable Long questionId,
            HttpServletRequest request
    ) {
        return ApiResponse.ok(adminService.approveQuestion(authentication.getName(), questionId, request.getRemoteAddr()));
    }

    @PostMapping("/questions/{questionId}/reject")
    public ApiResponse<Map<String, Object>> rejectQuestion(
            Authentication authentication,
            @PathVariable Long questionId,
            HttpServletRequest request
    ) {
        String actor = authentication != null ? authentication.getName() : "admin";
        return ApiResponse.ok(adminService.rejectQuestion(actor, questionId, request.getRemoteAddr()));
    }

    @GetMapping("/audit-logs")
    public ApiResponse<Map<String, Object>> listAuditLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "25") int size
    ) {
        return ApiResponse.ok(adminService.listAuditLogs(page, size));
    }

    @GetMapping("/pilot-metrics")
    public ApiResponse<Map<String, Object>> getProductSuccessMetrics() {
        return ApiResponse.ok(adminService.getProductSuccessMetrics());
    }
}
