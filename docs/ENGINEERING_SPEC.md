# NihonLab — Living Engineering Specification (Synced with SRS v1.3)

> **Purpose:** Single source of truth for AI & human development inside `nihongogo/`. Always read this file + `docs/IMPLEMENTATION_PLAN.md` before starting a new feature so short or open-ended prompts stay aligned with SRS v1.3.

---

## 1. Product Identity & Non-Negotiable Rules
- **Goal:** Learn usable daily Japanese from zero, verified by honest **N5-Style Practice Checkpoints** (100% free in v1, no paywalls).
- **Bilingual Support (`vi` primary / `en` secondary):**
  - `vi` mode shows **Âm Hán Việt** (Sino-Vietnamese) for Kanji.
  - `en` mode shows **Component Mnemonics** in the exact same UI slot.
- **Honest Expectations:**
  - Never present `80%` on a checkpoint as an official IRT-scaled JLPT pass — always label **"N5-Style Practice"**.
  - Study Plan explicitly separates the **10-Unit Starter Course (~30h survival foundation)** from **Full JLPT N5 Exam Readiness (~150–220h)**.
- **Excluded in v1 (Do NOT add unless explicitly promoted after the 5-Beginner Pilot):**
  - Energy Limits / Hearts (rejected permanently).
  - Branching Skill Trees, XP grinding, Weekly Challenges, Badges (deferred to v2).
  - Boss-Fight Projects (deferred to v1.5 after 5-Beginner Pilot).

---

## 2. Architecture & Tech Stack
- **Presentation Tier (`frontend/`):** React 19, TypeScript, Vite 6, Tailwind CSS v4, React Router 7, `react-i18next`.
- **Application Tier (`backend/`):** Java 17, Spring Boot 3.4.3, Maven Wrapper (`mvnw.cmd`), Spring Security (stateless JWT + RBAC), Spring Data JPA, Flyway, `networknt/json-schema-validator`.
- **Data Tier (`docker-compose.yml`):** MySQL 8.0 (`utf8mb4` / `utf8mb4_unicode_ci`). Flyway `V1__init_schema.sql` is the schema source of truth (`ddl-auto: validate`).
- **AI Integration (`backend/.../ai/`):** Strategy interface `LlmClient` (`mock` default in local dev; swappable to `gemini` or `openai` via `application.yml`). Strict JSON Schema validation (`schemas/generated-question.schema.json`) requiring `option_explanations` (A–D) and `n5_compliance_check`, always saved as `PENDING_REVIEW` for unified human approval.

---

## 3. UI & Typography System (Locked Design Direction)
- **5-Color Japanese Print & Stationery Palette:**
  - Washi Paper `#F7F6F2` (canvas), Sumi Ink `#1C242B` (text & `1px` rules), Aizome Indigo `#1E3A5F` (primary actions), Hanko Vermilion `#C83E2B` (seal accent, mistakes, blocked gates), Matcha Moss `#3D6B52` (verified audio, passed states).
  - No purple-blue gradients, no soft-shadow identical card grids, no flag emojis, no tiny all-caps eyebrow labels, no hover-lift animations.
- **Trilingual Fonts (EN + Full Vietnamese Diacritics + Japanese):**
  - Headings / Serif (`.font-serif-jp`): `'Noto Serif', 'Noto Serif JP', serif`.
  - Body / UI Sans: `'Be Vietnam Pro', 'Noto Sans JP', sans-serif`.
- **Hero Centerpiece:** Interactive Live Unit 1 Sentence & Kanji Anatomy strip (`私 は さくら大学 の 学生です 。`) with toggleable Furigana, Unit-1 Romaji bridge, and click-to-hear audio.

---

## 4. Pedagogical & Security Guardrails
- **Zero-to-Kana Onboarding:** Unit 0 (`/kana`) teaches 46 Hiragana + 46 Katakana + 4 orthographic rules + Speedrun Typing Drill + **Kana Check (`>= 90%`)**. Romaji bridge is available ONLY in Unit 0 and Unit 1.
- **Active Production Microlearning (`/microlearning`):** Bounded 5-card sessions (`Hook → Learn → Try → Feedback → Next`) mixing `MCQ`, `TYPED_KANA`, `SENTENCE_ORDER` (with single-tile undo), and 2-turn `GUIDED_ROLEPLAY`. Step 2 never spoils Step 3 answers; wrong answers show corrective feedback.
- **Spaced Repetition Anti-Snowball:** 6-step ladder (`1 → 3 → 7 → 14 → 30 → 60 days`), capped at `MAX_DAILY_REVIEWS = 25/day`, auto-pausing new cards when backlog `> 25`.
- **Checkpoint Gate:** Requires `>= 80%` overall **AND** `>= 60%` minimum in every section (`VOCAB_KANJI`, `GRAMMAR`, `READING`, `LISTENING`).
- **Anti-AI-Crawler & Security:** JWT required on all `/api/**` content endpoints; Cloudflare Turnstile (`mock` in dev, `turnstile` in prod) on `/api/auth/register` and `/api/auth/login`; per-IP `RateLimitFilter` (10 rpm auth / 60 rpm API) + `X-Robots-Tag: noai, noimageai`; `frontend/public/robots.txt` blocking AI bots.

---

## 5. Auto-Adjustment Protocol for Vague Prompts
When the user gives a brief or open-ended prompt:
1. Re-read `ENGINEERING_SPEC.md` and `IMPLEMENTATION_PLAN.md` to preserve SRS v1.3 alignment.
2. Expand the request into concrete, testable acceptance criteria before editing code.
3. Prefer small, verifiable vertical slices (compile backend + build frontend + verify in browser).
4. Only pause to ask the user for true human decisions (credentials/API keys, external services like Docker Desktop, product naming, or scope trade-offs).
5. Update `IMPLEMENTATION_PLAN.md` after each completed milestone.
