# NihonLab — Codebase Navigation Map (`CODE_MAP.md`)

> **How to use this map:** Before scanning files, look up the route, feature, API endpoint, or bug symptom below to jump straight to the exact file and function. Keep this map updated whenever routes, services, or feature slices change.

---

## 1. Quick Bug-Routing Signposts ("Where do I fix X?")

| If you need to fix or change… | Jump directly to | Key Function / Symbol |
|---|---|---|
| Navbar, skip link, mobile menu, language toggle (`VI/EN`), audio speed, footer | `frontend/src/app/Layout.tsx`, `app/usePageTitle.ts` | `Layout`, `navItems`, `toggleAudioSpeed`, `usePageTitle` |
| Route definitions & lazy page loading | `frontend/src/app/App.tsx` | `App` (`BrowserRouter` + `Routes`) |
| Streak, completed units, saved cards, mistake SRS, auth session | `frontend/src/app/LearningStateContext.tsx` | `completeStudyActivity`, `recordMistake`, `reviewMistake`, `hydrateFromBackend` |
| Japanese TTS playback (`ja-JP`, `0.75×` / `1.0×` speed) | `frontend/src/lib/japaneseAudio.ts` | `speakJapanese`, `getAudioSpeed`, `setAudioSpeed`, `hasJapaneseVoice` |
| API fetch wrapper & JWT header injection | `frontend/src/lib/apiClient.ts` | `apiFetch` |
| UI translations (`vi` / `en` keys) | `frontend/src/lib/locales/vi.json`, `en.json` | `i18n.ts` |
| Shared TypeScript data models | `frontend/src/types/domain.ts` | `LearningCard`, `UnitDeck`, `KanjiItem`, `MockExamQuestion` |
| Progress JSON export / restore & Hanko stamps | `frontend/src/components/HankoStampBook.tsx` | `handleExportProgress`, `handleImportProgress` |
| "Next Step" logic, Sentence Anatomy hero, Study Ledger | `frontend/src/features/dashboard/DashboardPage.tsx` | `nextStep`, `HERO_SENTENCE_TOKENS` |
| Unit 0 Kana table, 4 reading rules, Kana Check (`>= 90%`) | `frontend/src/features/curriculum/pages/KanaSpeedrunPage.tsx` | `KanaSpeedrunPage` + `data/kanaData.ts` |
| Syllabus roadmap table (Units 0–19 & exam gates) | `frontend/src/features/curriculum/pages/UnitsPage.tsx` | `LINEAR_N5_PATH`, `UNIT_1_DIALOGUE` |
| 5-card Microlearning player & keyboard shortcuts (`1/2/3`, `Enter`, `R`) | `frontend/src/features/curriculum/pages/MicrolearningPage.tsx` | `handleSelectOption`, `handleCheckTyped`, `handleCheckSentenceOrder`, `handleAdvanceCard` |
| Lesson card content (Units 1–19) | `frontend/src/features/curriculum/data/` | `index.ts` (`UNIT_DECKS`), `n5Unit1.ts`, `n5Units2To3.ts`, `n5Units4To10.ts`, `n4Units11To13.ts`, `n4Units14To16.ts`, `n3Units17To19.ts` |
| Timed Checkpoint 1 + N5 Set A/B + N4 + N3 Mock Exams | `frontend/src/features/exams/CheckpointPage.tsx` | `switchMode`, `handleStart`, `handleSubmit` + `data/{n5MockSetA,n5MockSetB,n4Mock,n3Mock}.ts` |
| 200 Kanji browser, 10-Q Kanji quiz, Grammar sheet | `frontend/src/features/reference/ReferenceLabPage.tsx` | `filteredKanji`, `startKanjiQuiz` + `data/kanji/*`, `data/n5GrammarSheet.ts` |
| HTML5 Canvas Kanji writing pad | `frontend/src/features/reference/components/KanjiWritingPad.tsx` | `redraw`, `handlePointerDown/Move/Up` |
| Practice hub tabs & arcade sprints | `frontend/src/features/games/MiniGamesPage.tsx` | `startSprint`, `handleSprintPick`, `handleSelectLeft/Right` |
| Verb drill / Ear trainer / Café / 9×9 Go / 9×9 Shogi | `frontend/src/features/games/components/` | `VerbConjugationDrill`, `MinimalPairEarTrainer`, `TokyoCafeRush`, `MiniGoGame`, `MiniShogiGame` |
| 60-day Mistake Notebook review | `frontend/src/features/mistakes/MistakeReviewPage.tsx` | `MistakeReviewPage` |
| Login / Register & Cloudflare Turnstile widget | `frontend/src/features/auth/AuthPage.tsx` | `AuthPage` + `components/TurnstileWidget.tsx` |
| Admin AI generation queue & pilot metrics | `frontend/src/features/admin/AdminPortalPage.tsx` | `AdminPortalPage` |
| Backend auth, JWT, BCrypt, RBAC, CORS, real logout | `backend/.../config/SecurityConfig.java`, `auth/*`, `security/TokenRevocationService.java` | `AuthService`, `JwtService`, `JwtAuthFilter`, `TokenRevocationService` |
| Backend OpenAPI 3 / Swagger UI & Redis/Local cache | `backend/.../config/OpenApiConfig.java`, `config/CacheConfig.java` | `/swagger-ui.html`, `/v3/api-docs`, `redisCacheManager` / `localCacheManager` |
| Backend global error responses & SLF4J logging | `backend/.../common/GlobalExceptionHandler.java` | `handleBadRequest`, `handleValidation`, `handleForbidden`, `handleGeneric` (safe ref ID) |
| Backend security audit logs (`V2`) | `backend/.../security/audit/*` | `SecurityAuditService.record`, `SecurityAuditEventType`, `SecurityAuditLogRepository` |
| Backend LLM adapters (`mock` / `ollama`) + Resilience4j & JSON Schema | `backend/.../ai/*` | `LlmClient`, `MockLlmClient`, `OllamaLlmClient` (`@CircuitBreaker`/`@Retry`), `JsonSchemaValidatorService` |
| Backend DB schema & seeded demo data | `backend/src/main/resources/db/migration/V1__init_schema.sql` | `content/ContentSeeder.java` |

---

## 2. Frontend Architecture Map (`frontend/src/` — Bulletproof React)

### Route Table (`src/app/App.tsx`)
| URL Path | Feature Slice | Page Component | Local Data Sources |
|---|---|---|---|
| `/` | `features/dashboard` | `DashboardPage` | Inline Unit 1 Sentence Anatomy + `LearningStateContext` |
| `/kana` | `features/curriculum` | `KanaSpeedrunPage` | `features/curriculum/data/kanaData.ts` |
| `/units` | `features/curriculum` | `UnitsPage` | `LINEAR_N5_PATH` (Units 0–19 + 5 exam gates) |
| `/microlearning?unit=1..19` | `features/curriculum` | `MicrolearningPage` | `features/curriculum/data/index.ts` (`UNIT_DECKS`) |
| `/reference` | `features/reference` | `ReferenceLabPage` | `data/kanji/index.ts` (200 Kanji) + `data/n5GrammarSheet.ts` |
| `/checkpoint?mode=...` | `features/exams` | `CheckpointPage` | `features/exams/data/index.ts` (`mock20`, `mock20b`, `n4mock`, `n3mock`) + `/api/assessments` |
| `/games` | `features/games` | `MiniGamesPage` | `components/{VerbConjugationDrill,MinimalPairEarTrainer,TokyoCafeRush,MiniGoGame,MiniShogiGame}` |
| `/mistakes` | `features/mistakes` | `MistakeReviewPage` | `LearningStateContext.mistakes` + `/api/assessments/mistakes/*` |
| `/login` | `features/auth` | `AuthPage` | `/api/auth/login`, `/api/auth/register` |
| `/admin` | `features/admin` | `AdminPortalPage` | `/api/admin/*` (`ROLE_ADMIN_TEACHER`) |

### `localStorage` Keys (`LearningStateContext.tsx` & Drills)
| Key | Owner | Purpose |
|---|---|---|
| `ui_locale` | `lib/i18n.ts`, `app/Layout.tsx` | Active UI language (`vi` or `en`) |
| `access_token`, `auth_user` | `app/LearningStateContext.tsx`, `lib/apiClient.ts` | JWT token & cached user profile |
| `ng_streak`, `ng_last_study_date` | `app/LearningStateContext.tsx` | Offline daily streak counter & last active date |
| `ng_kana_passed`, `ng_cp1_passed` | `app/LearningStateContext.tsx` | Gate 0 & Checkpoint 1 completion flags |
| `ng_completed_units`, `ng_saved_cards` | `app/LearningStateContext.tsx` | Completed unit numbers (`1..19`) & bookmarked cards |
| `ng_mistakes` | `app/LearningStateContext.tsx` | 60-day Leitner SRS mistake queue (`1→3→7→14→30→60d`) |
| `ng_listen_best` | `features/games/MiniGamesPage.tsx` | Best 60-second Listen Sprint score |

---

## 3. Backend API & Module Map (`backend/src/main/java/com/nihongogo/`)

| HTTP Endpoint | Controller & Method | Service / Helper | Repositories / Tables | Auth / Role |
|---|---|---|---|---|
| `GET /api/health` | `common/HealthController.health` | — | — | Public |
| `POST /api/auth/register` | `auth/AuthController.register` | `AuthService.register`, `CaptchaVerifier` | `UserRepository` (`users`) | Public (Rate-limited) |
| `POST /api/auth/login` | `auth/AuthController.login` | `AuthService.login`, `JwtService`, `CaptchaVerifier` | `UserRepository` (`users`) | Public (Rate-limited) |
| `POST /api/v1/auth/logout` | `auth/AuthController.logout` | `TokenRevocationService`, `SecurityAuditService` | Redis / Local blocklist + `security_audit_logs` | Authenticated |
| `GET /api/v1/auth/me` | `auth/AuthController.me` | `AuthService.getCurrentProfile` | `UserRepository` (`users`) | Authenticated |
| `PATCH /api/auth/preferences` | `auth/AuthController.updatePreferences` | `AuthService.updatePreferences` | `UserRepository` (`users`) | Authenticated |
| `POST /api/auth/kana-check-pass` | `auth/AuthController.markKanaCheckPassed` | `AuthService.markKanaCheckPassed` | `UserRepository` (`users`) | Authenticated |
| `GET /api/courses` | `content/ContentController.listCourses` | — | `CourseRepository` (`courses`) | Authenticated |
| `GET /api/courses/{id}/units` | `content/ContentController.listUnits` | — | `UnitRepository` (`units`) | Authenticated |
| `GET /api/courses/units/{id}` | `content/ContentController.getUnitDetail` | — | `UnitRepository`, `LearningCardRepository` | Authenticated |
| `GET /api/microlearning/session` | `microlearning/MicrolearningController.getFiveCardSession` | *(to extract → Service)* | `LearningCardRepository`, `UserCardScheduleRepository` | Authenticated |
| `POST /api/microlearning/cards/{id}/answer` | `microlearning/MicrolearningController.submitCardAnswer` | *(to extract → Service)* | `UserCardScheduleRepository`, `UserCardReviewLogRepository` | Authenticated |
| `POST /api/microlearning/session/complete` | `microlearning/MicrolearningController.completeSession` | `StreakService.recordCompletedActivity` | `UserStreakRepository` (`user_streaks`) | Authenticated |
| `GET /api/streak` | `streak/StreakController.getMyStreak` | `StreakService.getOrCreate` | `UserStreakRepository` (`user_streaks`) | Authenticated |
| `POST /api/study-plan` | `studyplan/StudyPlanController.upsertStudyPlan` | — | `StudyPlanRepository` (`study_plans`) | Authenticated |
| `GET /api/study-plan/dashboard` | `studyplan/StudyPlanController.getDashboardSummary` | `StreakService` | `StudyPlanRepository`, `UserCardScheduleRepository` | Authenticated |
| `GET /api/v1/assessments/question-sets` | `assessment/AssessmentController.listQuestionSets` | `AssessmentService.listPublishedQuestionSets` | `QuestionSetRepository` (`question_sets`) | Authenticated |
| `GET /api/v1/assessments/question-sets/{id}` | `assessment/AssessmentController.startQuestionSet` | `AssessmentService.startQuestionSet` (batched, no N+1) | `QuestionSetItemRepository`, `QuestionRepository` | Authenticated |
| `POST /api/v1/assessments/question-sets/{id}/submit` | `assessment/AssessmentController.submitAttempt` | `AssessmentService.submitAttempt`, `StreakService` | `TestAttemptRepository`, `MistakeReviewRepository` | Authenticated |
| `GET /api/v1/assessments/history?page=&size=` | `assessment/AssessmentController.getResultHistory` | `AssessmentService.getResultHistory` (paginated) | `TestAttemptRepository` (`test_attempts`) | Authenticated |
| `GET /api/v1/assessments/mistakes/due?page=&size=` | `assessment/AssessmentController.getDueMistakeReviews` | `AssessmentService.getDueMistakeReviews` (batched + paginated) | `MistakeReviewRepository` (`mistake_reviews`) | Authenticated |
| `POST /api/v1/assessments/mistakes/{id}/review` | `assessment/AssessmentController.submitMistakeReview` | `AssessmentService.submitMistakeReview` | `MistakeReviewRepository` (`mistake_reviews`) | Authenticated |
| `POST /api/v1/ai/explain-wrong-answer` | `ai/AiController.explainWrongAnswer` | `LlmClient` | — | Authenticated |
| `POST /api/v1/admin/units/{id}/generate-questions` | `admin/AdminController.generateAiQuestions` | `AdminService.generateAiQuestion`, `LlmClient`, `JsonSchemaValidatorService` | `QuestionRepository`, `AiGenerationLogRepository` | `ADMIN_TEACHER` |
| `GET /api/v1/admin/review-queue?status=&section=&page=&size=` | `admin/AdminController.listPendingReviewQuestions` | `AdminService.listReviewQueue` (paginated + filtered) | `QuestionRepository` (`questions`) | `ADMIN_TEACHER` |
| `POST /api/v1/admin/questions/{id}/approve` | `admin/AdminController.approveQuestion` | `AdminService.approveQuestion`, `SecurityAuditService` | `QuestionRepository` (`questions`) | `ADMIN_TEACHER` |
| `POST /api/v1/admin/questions/{id}/reject` | `admin/AdminController.rejectQuestion` | `AdminService.rejectQuestion`, `SecurityAuditService` | `QuestionRepository` (`questions`) | `ADMIN_TEACHER` |
| `GET /api/v1/admin/audit-logs?page=&size=` | `admin/AdminController.listAuditLogs` | `AdminService.listAuditLogs` | `SecurityAuditLogRepository` (`security_audit_logs`) | `ADMIN_TEACHER` |
| `GET /api/v1/admin/pilot-metrics` | `admin/AdminController.getProductSuccessMetrics` | `AdminService.getProductSuccessMetrics` | `UserRepository`, `UserCardReviewLogRepository`, `AiGenerationLogRepository` | `ADMIN_TEACHER` |
| `GET /swagger-ui.html`, `/v3/api-docs` | SpringDoc OpenAPI 3 | `config/OpenApiConfig` | — | Public |
| `GET /actuator/health`, `/actuator/metrics` | Spring Boot Actuator | Micrometer | — | Health: Public / Metrics: `ADMIN_TEACHER` |

---

## 4. Build, Config, Tests & CI Map

| Area | File Path | Role |
|---|---|---|
| Frontend build & `@/` alias | `frontend/vite.config.ts`, `frontend/tsconfig.json` | Base path (`/NihonLab/` on Pages, `/` locally) + `@/*` alias |
| Frontend entry, SEO & PWA | `frontend/index.html`, `public/{manifest.webmanifest,robots.txt,sitemap.xml,sw.js}` | SEO meta/OG, sitemap, anti-AI crawler rules, offline Service Worker |
| Environment template | `.env.example` | Documents all DB, JWT, CORS, LLM, CAPTCHA, Redis & Vite vars |
| Backend config & MySQL | `backend/src/main/resources/application.yml`, `docker-compose.yml` | Port `8080` API, MySQL 8.0 on host port `3307` |
| DB schema & AI schema | `backend/src/main/resources/db/migration/V1__init_schema.sql`, `V2__security_audit_logs.sql`, `schemas/generated-question.schema.json` | Flyway tables (`V1` core + `V2` audit logs) & Draft 2020-12 question validator |
| Backend tests & coverage | `backend/src/test/java/com/nihongogo/` | `AuthServiceTest`, `AssessmentServiceTest`, `AdminSecurityWebMvcTest`, `JwtServiceTest`, `TokenRevocationServiceTest`, `StreakServiceTest`, `JsonSchemaValidatorServiceTest`, `FlywayMysqlIntegrationTest` + JaCoCo |
| Frontend tests (Vitest) | `frontend/src/features/**/__tests__/*.test.ts` | `curriculumIntegrity.test.ts` (95 cards), `examsAndKanjiIntegrity.test.ts` (80 exam Qs + 200 Kanji) |
| CI, Security & Pages deploy | `.github/workflows/{ci,security,deploy-pages}.yml`, `.github/dependabot.yml` | Vitest + Vite build, Maven tests + JaCoCo, CodeQL SAST + npm audit, Dependabot, static Pages deploy |
| Living specs | `docs/ENGINEERING_SPEC.md`, `docs/IMPLEMENTATION_PLAN.md` | SRS v1.3 engineering contract & milestone tracker |
