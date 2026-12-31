# NihonLab — Japanese Learning & N5-Style Exam Assistant

Web application for learning usable daily Japanese from zero with honest N5-Style Practice checkpoints, built from **SRS v1.3** (`SRS_Tro_Ly_AI_Tieng_Nhat.docx`).

## Tech Stack
- **Backend:** Java 17, Spring Boot 3.4, Spring Security (JWT + RBAC), Spring Data JPA, Flyway, MySQL 8.0 (`utf8mb4_unicode_ci`), JSON Schema Validator (`networknt`).
- **Frontend:** React 19, TypeScript, Vite, React Router, `react-i18next` (Bilingual `vi` / `en`), Tailwind CSS v4.
- **Database:** MySQL 8.0 via Docker Compose (`docker-compose.yml`).
- **AI Integration:** Provider-agnostic `LlmClient` adapter with strict JSON Schema validation (`GeneratedJLPTQuestion`) and `MockLlmClient` fallback for local dev without API keys.

## Core Modules (Mapped to SRS v1.2)
1. **Auth & RBAC (`FR-01`)**: JWT authentication with `LEARNER` and `ADMIN_TEACHER` roles, `ui_locale` (`vi`/`en`), and IANA `timezone`.
2. **Courses, Units & Shadowing (`FR-02`–`FR-05`)**: Linear N5 situational units with Dialogue, Vocab/Kanji (Âm Hán Việt for `vi` / Component Mnemonics for `en`), Grammar, and browser-local Shadowing.
3. **5-Minute Microlearning Card Feed (`FR-17`–`FR-18`)**: Bounded 5-card sessions (`Hook → Learn → Try → Feedback → Next`), deterministic priority (`Due → Weak → New`), and 1–3–7 day review intervals.
4. **Timezone-Safe Daily Streaks (`FR-19`)**: Local-date streak tracking with automatic Freeze Shields (+1 shield per 7-day streak, max 2).
5. **Assessment, Checkpoints & Mistake Review (`FR-06`, `FR-09`–`FR-11`, `FR-13`)**: Unit Practice Sets, timed 4-section JLPT Checkpoints (`>= 80%` unlock gate + weak `topic_tag` remediation), and Leitner Spaced Repetition Mistake Notebook.
6. **AI Pipeline & Human-in-the-Loop (`FR-07`, `FR-08`, `FR-12`)**: Strict JSON Schema-validated MCQ generation saved as `PENDING_REVIEW` until Admin approval, cached Vietnamese/English wrong-answer explanations, and `ai_generation_logs` auditing.
7. **Study Plan & Progress Dashboard (`FR-14`–`FR-15`)**: Daily study hours target, estimated N5 finish date, and retention progress.

## Quick Start

### 1. Start MySQL 8.0
```powershell
docker compose up -d
```

### 2. Run Backend (Spring Boot)
```powershell
cd backend
# Set optional environment variables for real LLM:
# $env:LLM_PROVIDER="gemini"; $env:LLM_API_KEY="your-key"
.\mvnw.cmd spring-boot:run
```
API runs at `http://localhost:8080`.

### 3. Run Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173`.
