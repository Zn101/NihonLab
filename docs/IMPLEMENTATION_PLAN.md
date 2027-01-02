# NihonLab — Living Implementation Plan

> Last updated: 2026-12-29 | Current Focus: **Phase 4 — 5-Beginner Pilot Gate & Retention Upgrades (v1.5)**

---

## Phase 0 — Foundation, UI System & Zero-to-Kana UX (Completed)
- [x] Project folder at `C:\Users\hungt\Desktop\nihongogo` with `docker-compose.yml` (MySQL 8.0 `utf8mb4`).
- [x] Spring Boot 3.4.3 backend frame + Maven Wrapper (`mvnw.cmd`) compiling cleanly (`43` Java files).
- [x] Flyway `V1__init_schema.sql` aligned to SRS v1.3 (Can-Do goals, Audio QA, 60d SRS + review logs, `option_explanations`, sectional minimums).
- [x] Japanese editorial UI system (5 stationery colors, `Noto Serif`/`Be Vietnam Pro`/`Noto Sans JP`, mobile drawer, live Sentence Anatomy hero).
- [x] Unit 0 Kana Speedrun (`/kana`: 46 Hiragana/Katakana + 4 reading rules + Speedrun Drill + Kana Check `>= 90%`) and Unit 1 Romaji bridge + Web Speech JP audio.
- [x] Layered anti-crawler protection (`robots.txt`, `X-Robots-Tag`, `RateLimitFilter`, Cloudflare Turnstile verifier + `/login` UI).
- [x] Core JPA wiring (`User`, `Course`, `UnitEntity`, `LearningCardEntity`, `ContentSeeder`, `UserCardSchedule`, `UserCardReviewLog`, `StudyPlan`, `UserStreak`).

---

## Phase 1 — Live Full-Stack E2E Smoke Test (Completed)
- [x] Start Docker Desktop → `docker compose up -d` (MySQL 8.0 healthy on `:3307->3306`, avoiding local `:3306` conflict).
- [x] Run `.\mvnw.cmd spring-boot:run` → Flyway `V1__init_schema.sql` succeeded and `ContentSeeder` populated demo accounts + N5 Unit 0/1 + 5 Unit-1 cards.
- [x] Verified end-to-end in browser:
  - Sign in at `/login` (`learner@nihongogo.local` / `password123`) → `POST /api/auth/login` `200 OK`, JWT stored.
  - `GET /api/auth/me` & `GET /api/streak` `200 OK` → hydrated live MySQL streak (`0 ngày / 1 khiên`) and `Demo Learner` badge.
- [x] Added logout button & signed-in user badge in `Layout.tsx` (and fixed `1280px` header spacing).

---

## Phase 2 — Full DB-Backed Assessment, Mistakes & Units 2–3 (Completed)
- [x] Wired JPA entities & repositories for `QuestionSet`, `Question`, `QuestionSetItem`, `TestAttempt`, and `MistakeReview`.
- [x] Connected `/checkpoint` and `/mistakes` to real `/api/assessments/**` endpoints (live MySQL attempt history, sectional 60% floor grading, pre-approved explanations, and 60-day mistake review persistence).
- [x] Authored bilingual (`vi` + `en`) active-production decks for **Unit 2 (Ordering at a Café)**, **Unit 3 (Daily Routine & Time)**, and seeded **N5-Style Checkpoint 1** in MySQL.
- [ ] *(Optional asset step)* Replace browser Web Speech TTS with static human-verified `.mp3` audio files once recorded (`audio_qa_status = VERIFIED`).

---

## Phase 3 — Zero-Cost Local/Placebo AI & Admin Review Queue (Completed)
- [x] Implemented free local `OllamaLlmClient` (`LLM_PROVIDER=ollama`, `http://localhost:11434/api/chat` JSON mode) + upgraded zero-cost `MockLlmClient` (`placebo-local` pool) behind `LlmClient` with bounded retries (`NFR-07`) and `ai_generation_logs` audit persistence (`NFR-10`).
- [x] Connected `/admin` Generate / Approve / Reject actions to real RBAC-protected `/api/admin/**` endpoints (`ROLE_ADMIN_TEACHER`) backed by MySQL `questions`.
- [x] Wired `/api/admin/pilot-metrics` to real SQL telemetry queries (`users`, `user_card_review_logs`, `ai_generation_logs`).

---

## Phase 4 — 5-Beginner Pilot Gate & Retention Upgrades (v1.5 Implemented)
- [x] **Hanko Stamp Book (御朱印帳)** on Dashboard (`仮` Kana, `初` Unit 1, `食` Unit 2, `時` Unit 3, `合` Checkpoint 1, `続` Daily Habit) rewarding real mastery instead of XP grinding.
- [x] **60-Second Active Recall Mini-Games (`/games`)**: Tokyo Café Rush, Listen & Tap 60s Audio Sprint, Kanji ↔ Âm Hán Việt Match, 9×9 Go (`囲碁`) + Tsumego puzzles, and 9×9 Shogi (`将棋`) + Tsume-shogi puzzles.
- [ ] Run real-world pilot with 5 beginners on Units 0–3 + Checkpoint 1 and verify the 3 Success Metrics (`First-Lesson >= 75%`, `Week-1 Return >= 40%`, `7-Day Retention >= 70%`).

---

## Phase A — N5 Exam-Ready Curriculum & Mock Exam Upgrade (Completed)
- [x] Authored complete bilingual (`vi` + Âm Hán Việt & `en` + Component Mnemonics) active-production decks for **Units 4–10** (`n5CurriculumUnits4To10.ts`), bringing the linear N5 path to **10 full units (50 active cards)** wired across `UnitsPage`, `MicrolearningPage`, and `DashboardPage`.
- [x] Added **JLPT N5 Verb Conjugation Drill** (`VerbConjugationDrill.tsx`) inside `/games`, drilling Group I / II / III verbs across `て`, `ない`, Dictionary, and `た` forms (4-choice + Typed Kana modes, Japanese audio, conjugation cheat sheet, and automatic Mistake Notebook logging).
- [x] Added **Full 20-Question N5-Style Practice Mock Exam (30 min)** (`n5MockExam20.ts`) on `/checkpoint` covering all 4 JLPT sections (5 Vocab/Kanji, 5 Grammar including 3 authentic JLPT `★` 4-slot sentence-ordering questions, 5 Reading passages, 5 Listening clips) with `>= 80%` overall + `>= 60%` sectional floor grading and pre-written explanations for every option.
- [x] Added **JLPT N5 Reference Lab (`/reference`)**: **100 Essential N5 Kanji** (`n5Kanji100.ts`) with Âm Hán Việt / English mnemonics, audio compounds, an interactive HTML5 Canvas **Kanji Writing Pad** (`KanjiWritingPad.tsx`) with ghost trace guide, a **10-Question Kanji Quiz**, and a **10-Particle + 18-Pattern N5 Grammar Cheat Sheet** (`n5GrammarSheet.ts`).
- [x] Added route-level **React.lazy code-splitting** in `App.tsx` (reducing main bundle from 611 kB to 351 kB with zero chunk warnings) and backend **JUnit 5 unit tests** (`JsonSchemaValidatorServiceTest` & `StreakServiceTest`).

---

## Phase B — Mock Exam Set B, N4 Starter Bridge & Listening Minimal-Pair Trainer (Completed)
- [x] Added **N5-Style Practice Mock Exam — Set B (20 fresh questions · 30 min · 3 new ★ ordering questions)** (`n5MockExamSetB.ts`) wired into `/checkpoint?mode=mock20b` and `/units`.
- [x] Added **JLPT N4 Starter Bridge (Units 11–13 · 15 active-production cards)** (`n4BridgeUnits11To13.ts`): Potential Form + `～ながら`, Giving/Receiving (`あげる・もらう・くれる` + favors), and Volitional Form (`～ようと思っています`) + `～ば` / `～すぎる`.
- [x] Added **Long-Vowel (`ー`) & Small-Tsu (`っ`) Minimal-Pair Ear Trainer** (`MinimalPairEarTrainer.tsx`) inside `/games` with mora beat breakdowns and side-by-side audio comparison.

---

## Phase C — Full N4 Core Curriculum, N4 Mock Exam, 60 N4 Kanji & PWA Backup (Completed)
- [x] Authored **N4 Bridge Units 14–16 (15 active-production cards)** (`n4Units14To16.ts`): Passive Form + `～ておく`, Causative Form (`～させる`) + `～てしまう`, and Core Keigo (Honorifics vs Humble) + `～ようになる / ～ようにする` — bringing total curriculum to **16 Units (80 active cards)**.
- [x] Authored **20-Question JLPT N4-Style Practice Mock Exam (with 3 N4 ★ ordering questions)** (`n4MockExam20.ts`) wired into `/checkpoint?mode=n4mock` (60 total timed exam questions across N5 Set A, N5 Set B, and N4 Mock).
- [x] Added **60 Essential JLPT N4 Kanji** (`n4Kanji60.ts`) with an N5/N4 level toggle in `/reference` (**160 Kanji total** with Âm Hán Việt, audio compounds, Canvas Writing Pad, and 10-question Quiz).
- [x] Added **PWA Web Manifest & Hanko SVG App Icon** (`manifest.webmanifest`, `hanko-icon.svg`) plus one-click **JSON Study Progress Export / Import Backup** in `HankoStampBook.tsx`.

---

## Phase D — JLPT N3 Bridge, 200-Kanji Lab, GitHub Actions CI & Pages Deploy (Completed)
- [x] Authored **JLPT N3 Bridge Units 17–19 (15 active-production cards)** (`n3BridgeUnits17To19.ts`): `ために` vs `ように`, `ことにする / ことになる`, `はずだ`, `おかげで` vs `せいで`, `うちに`, `たびに`, `わけではない`, `てばかり`, `っぱなし`, `がち`, `に対して` — bringing total curriculum to **19 Units (95 active cards)**.
- [x] Authored **20-Question JLPT N3-Style Practice Mock Exam (with 3 N3 ★ ordering questions)** (`n3MockExam20.ts`) wired into `/checkpoint?mode=n3mock` (**4 full 20-question mock exams = 80 timed exam questions**).
- [x] Added **40 Essential JLPT N3 Kanji** (`n3Kanji40.ts`) with N5/N4/N3 toggle in `/reference` (**200 Kanji total**).
- [x] Added **GitHub Actions CI** (`.github/workflows/ci.yml`: frontend Vite build + backend JUnit 5 tests) and **GitHub Pages Deploy** (`.github/workflows/deploy-pages.yml` with `VITE_BASE_PATH=/NihonLab/` and SPA `404.html` fallback), plus updated `README.md`.
