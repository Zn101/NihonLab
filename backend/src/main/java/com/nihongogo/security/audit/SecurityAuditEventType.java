package com.nihongogo.security.audit;

public enum SecurityAuditEventType {
    REGISTER_SUCCESS,
    LOGIN_SUCCESS,
    LOGIN_FAILED,
    CAPTCHA_FAILED,
    LOGOUT,
    ADMIN_QUESTION_APPROVED,
    ADMIN_QUESTION_REJECTED
}
