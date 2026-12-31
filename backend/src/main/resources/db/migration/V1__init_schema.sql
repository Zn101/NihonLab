-- Flyway V1: Unified MySQL 8.0 (utf8mb4_unicode_ci) Schema for NihongoGo (SRS v1.3)

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'LEARNER',
    ui_locale VARCHAR(5) NOT NULL DEFAULT 'vi',
    timezone VARCHAR(64) NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
    daily_review_cap INT NOT NULL DEFAULT 25,
    kana_check_passed BOOLEAN NOT NULL DEFAULT FALSE,
    current_unit_order INT NOT NULL DEFAULT 0,
    first_lesson_completed_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE user_streaks (
    user_id BIGINT PRIMARY KEY,
    current_streak INT NOT NULL DEFAULT 0,
    longest_streak INT NOT NULL DEFAULT 0,
    freeze_shields INT NOT NULL DEFAULT 1,
    last_active_local_date DATE NULL,
    CONSTRAINT fk_user_streaks_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE user_daily_activity (
    user_id BIGINT NOT NULL,
    local_study_date DATE NOT NULL,
    lessons_completed INT NOT NULL DEFAULT 0,
    reviews_completed INT NOT NULL DEFAULT 0,
    checkpoints_passed INT NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, local_study_date),
    CONSTRAINT fk_daily_activity_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    jlpt_level VARCHAR(10) NOT NULL DEFAULT 'N5',
    title_i18n JSON NOT NULL,
    description_i18n JSON NULL,
    estimated_total_hours INT NOT NULL DEFAULT 30,
    is_published BOOLEAN NOT NULL DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE units (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT NOT NULL,
    unit_number INT NOT NULL,
    title_i18n JSON NOT NULL,
    situation_topic_i18n JSON NULL,
    can_do_goal_i18n JSON NOT NULL,
    estimated_minutes INT NOT NULL DEFAULT 30,
    shadowing_audio_url VARCHAR(500) NULL,
    audio_qa_status ENUM('NONE', 'PENDING_QA', 'VERIFIED') NOT NULL DEFAULT 'NONE',
    shadowing_script TEXT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
    UNIQUE KEY uk_course_unit (course_id, unit_number),
    CONSTRAINT fk_units_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE vocab_kanji_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    unit_id BIGINT NOT NULL,
    word_jp VARCHAR(255) NOT NULL,
    kana_reading VARCHAR(255) NOT NULL,
    kanji_chars VARCHAR(100) NULL,
    han_viet_or_mnemonic_i18n JSON NOT NULL,
    meaning_i18n JSON NOT NULL,
    example_jp VARCHAR(500) NULL,
    example_i18n JSON NULL,
    CONSTRAINT fk_vocab_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE grammar_points (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    unit_id BIGINT NOT NULL,
    topic_tag VARCHAR(60) NOT NULL,
    pattern_jp VARCHAR(255) NOT NULL,
    title_i18n JSON NOT NULL,
    explanation_i18n JSON NOT NULL,
    example_pairs_json JSON NOT NULL,
    CONSTRAINT fk_grammar_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE dialogue_lines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    unit_id BIGINT NOT NULL,
    line_order INT NOT NULL,
    speaker_name VARCHAR(100) NOT NULL,
    text_jp TEXT NOT NULL,
    text_i18n JSON NOT NULL,
    audio_url VARCHAR(500) NULL,
    audio_qa_status ENUM('NONE', 'PENDING_QA', 'VERIFIED') NOT NULL DEFAULT 'NONE',
    CONSTRAINT fk_dialogue_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE learning_cards (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    unit_id BIGINT NOT NULL,
    card_order INT NOT NULL DEFAULT 1,
    topic_tag VARCHAR(60) NOT NULL,
    try_task_type ENUM('MCQ', 'TYPED_KANA', 'SENTENCE_ORDER', 'GUIDED_ROLEPLAY') NOT NULL DEFAULT 'MCQ',
    difficulty_tier INT NOT NULL DEFAULT 1,
    japanese_focus VARCHAR(255) NOT NULL,
    han_viet_or_mnemonic_i18n JSON NULL,
    hook_i18n JSON NOT NULL,
    learn_content_i18n JSON NOT NULL,
    short_media_url VARCHAR(500) NULL,
    audio_qa_status ENUM('NONE', 'PENDING_QA', 'VERIFIED') NOT NULL DEFAULT 'NONE',
    try_payload_i18n JSON NOT NULL,
    CONSTRAINT fk_cards_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE user_card_schedules (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    card_id BIGINT NOT NULL,
    interval_days INT NOT NULL DEFAULT 1,
    next_review_date DATE NOT NULL,
    is_saved BOOLEAN NOT NULL DEFAULT FALSE,
    is_too_hard BOOLEAN NOT NULL DEFAULT FALSE,
    last_quiz_passed BOOLEAN NOT NULL DEFAULT FALSE,
    last_reviewed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_card (user_id, card_id),
    INDEX idx_user_due (user_id, next_review_date),
    CONSTRAINT fk_card_sched_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_card_sched_card FOREIGN KEY (card_id) REFERENCES learning_cards(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- SRS v1.3 Section 7.2: Tracks every review attempt so 7-Day Delayed Retention Accuracy (>= 7d) is exact
CREATE TABLE user_card_review_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    card_id BIGINT NOT NULL,
    scheduled_interval_days INT NOT NULL,
    passed BOOLEAN NOT NULL,
    reviewed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_interval (user_id, scheduled_interval_days),
    CONSTRAINT fk_review_log_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_review_log_card FOREIGN KEY (card_id) REFERENCES learning_cards(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE question_sets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT NOT NULL,
    unit_id BIGINT NULL,
    set_type ENUM('UNIT_PRACTICE', 'KANA_CHECK', 'PLACEMENT_SKIP', 'N5_STYLE_CHECKPOINT') NOT NULL,
    title_i18n JSON NOT NULL,
    time_limit_minutes INT NOT NULL DEFAULT 15,
    pass_overall_percent INT NOT NULL DEFAULT 80,
    min_section_percent INT NOT NULL DEFAULT 60,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_qset_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT fk_qset_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE questions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    source_unit_id BIGINT NOT NULL,
    question_format ENUM('MCQ', 'TYPED_KANA', 'SENTENCE_ORDER', 'GUIDED_ROLEPLAY') NOT NULL DEFAULT 'MCQ',
    jlpt_section_type ENUM('KANA', 'VOCAB_KANJI', 'GRAMMAR', 'READING', 'LISTENING') NOT NULL,
    topic_tag VARCHAR(60) NOT NULL DEFAULT 'general',
    question_text TEXT NOT NULL,
    media_audio_url VARCHAR(500) NULL,
    audio_qa_status ENUM('NONE', 'PENDING_QA', 'VERIFIED') NOT NULL DEFAULT 'NONE',
    reading_passage TEXT NULL,
    options_json JSON NOT NULL,
    correct_answer CHAR(1) NOT NULL,
    explanation_i18n JSON NOT NULL,
    option_explanations_i18n JSON NOT NULL,
    is_ai_generated BOOLEAN NOT NULL DEFAULT FALSE,
    review_status ENUM('PENDING_REVIEW', 'PUBLISHED', 'REJECTED') NOT NULL DEFAULT 'PENDING_REVIEW',
    approved_by BIGINT NULL,
    CONSTRAINT fk_questions_unit FOREIGN KEY (source_unit_id) REFERENCES units(id) ON DELETE CASCADE,
    CONSTRAINT fk_questions_approver FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE question_set_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_set_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    display_order INT NOT NULL DEFAULT 1,
    CONSTRAINT fk_qsi_set FOREIGN KEY (question_set_id) REFERENCES question_sets(id) ON DELETE CASCADE,
    CONSTRAINT fk_qsi_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE test_attempts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    question_set_id BIGINT NOT NULL,
    total_score INT NOT NULL DEFAULT 0,
    max_score INT NOT NULL DEFAULT 0,
    overall_percent INT NOT NULL DEFAULT 0,
    min_section_achieved_percent INT NOT NULL DEFAULT 0,
    passed BOOLEAN NOT NULL DEFAULT FALSE,
    section_scores_json JSON NOT NULL,
    weak_topic_tags_json JSON NULL,
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    submitted_at TIMESTAMP NULL,
    CONSTRAINT fk_attempts_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_attempts_set FOREIGN KEY (question_set_id) REFERENCES question_sets(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE attempt_answers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    attempt_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    selected_option CHAR(1) NULL,
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_ans_attempt FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE,
    CONSTRAINT fk_ans_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE ai_explanation_caches (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_id BIGINT NOT NULL,
    wrong_option CHAR(1) NOT NULL,
    locale VARCHAR(5) NOT NULL DEFAULT 'vi',
    explanation_payload_json JSON NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_ai_cache (question_id, wrong_option, locale),
    CONSTRAINT fk_ai_cache_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE mistake_reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    interval_days INT NOT NULL DEFAULT 1,
    wrong_count INT NOT NULL DEFAULT 1,
    next_review_date DATE NOT NULL,
    status VARCHAR(25) NOT NULL DEFAULT 'ACTIVE',
    UNIQUE KEY uk_mistake_user_question (user_id, question_id),
    CONSTRAINT fk_mistake_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_mistake_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE study_plans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    hours_per_day DECIMAL(4,2) NOT NULL DEFAULT 1.00,
    start_date DATE NOT NULL,
    estimated_finish_date DATE NOT NULL,
    UNIQUE KEY uk_plan_user_course (user_id, course_id),
    CONSTRAINT fk_plan_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_plan_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE unit_progress (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    unit_id BIGINT NOT NULL,
    lesson_completed BOOLEAN NOT NULL DEFAULT FALSE,
    shadowing_completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMP NULL,
    UNIQUE KEY uk_progress_user_unit (user_id, unit_id),
    CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_progress_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE ai_generation_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NULL,
    feature_type VARCHAR(40) NOT NULL,
    prompt_version VARCHAR(30) NOT NULL,
    request_summary TEXT NULL,
    raw_response_json JSON NULL,
    is_schema_valid BOOLEAN NOT NULL DEFAULT FALSE,
    latency_ms INT NOT NULL DEFAULT 0,
    token_usage INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_ai_log_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
