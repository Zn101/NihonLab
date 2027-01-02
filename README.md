# NihonLab — Japanese Learning & JLPT N5–N3 Exam Lab

Free, zero-cost, bilingual (**Vietnamese + Âm Hán Việt** / **English + Component Mnemonics**) Japanese learning & exam practice platform covering **Zero → Kana → JLPT N5 → N4 → N3 Bridge**, built from **SRS v1.3**.

## Highlights
- **19 Active-Production Units (95 Cards):** Unit 0 Kana Speedrun + Kana Check (`>= 90%`), Units 1–10 (full JLPT N5), Units 11–16 (JLPT N4 Core: Potential, Giving/Receiving, Volitional, Passive, Causative, Keigo), and Units 17–19 (JLPT N3 Bridge).
- **4 Timed 20-Question JLPT-Style Mock Exams (80 Questions Total) + MySQL Checkpoint 1:**
  - N5 Set A, N5 Set B, N4 Mock, and N3 Mock — each with 5 Vocab/Kanji, 5 Grammar (including **authentic JLPT `★` sentence-ordering questions**), 5 Reading passages, and 5 Listening clips, graded with `>= 80%` overall + `>= 60%` sectional floor.
- **200-Kanji Reference Lab & Interactive Canvas Writing Pad (`/reference`):**
  - 100 N5 + 60 N4 + 40 N3 Kanji with Âm Hán Việt, On/Kun readings, audio compounds, HTML5 Canvas writing pad with trace guide, 10-question Kanji Quiz, and a 10-Particle + 18-Pattern N5 Grammar Cheat Sheet.
- **Active Recall Practice & Mini-Games (`/games`):**
  - N5 Verb Conjugation Drill (`て / ない / Dictionary / た`), Long-Vowel (`ー`) & Small-Tsu (`っ`) Ear Trainer, Tokyo Café Rush (60s), 60s Listen & Tap, Kanji Match, 9×9 Go (`囲碁`) + Tsumego puzzles, and 9×9 Shogi (`将棋`) + Tsume-shogi puzzles.
- **60-Day Mistake Notebook (`/mistakes`) + Hanko Stamp Book + JSON Backup:**
  - Missed cards, verbs, Kanji, and exam questions automatically flow into a spaced-repetition notebook; progress can be exported/restored as `.json` anytime.
- **Zero-Cost AI & Full-Stack Backend (`backend/`):**
  - Java 17, Spring Boot 3.4.3, Spring Security (JWT + RBAC), Flyway + MySQL 8.0 (`utf8mb4_unicode_ci`), Cloudflare Turnstile + rate limiting, Draft 2020-12 JSON Schema validation, free local `OllamaLlmClient` + `placebo-local` `MockLlmClient`, and JUnit 5 tests.
- **PWA-Ready + GitHub Actions CI & Pages Deploy:**
  - Automated CI (`frontend` build + `backend` JUnit 5 tests) and static GitHub Pages deployment (`.github/workflows/`).

## Navigation & Documentation
- **[Codebase Map (`docs/CODE_MAP.md`)](docs/CODE_MAP.md)** — Quick signpost mapping every route, feature slice, function, API endpoint, and bug-routing target.
- **[Engineering Spec (`docs/ENGINEERING_SPEC.md`)](docs/ENGINEERING_SPEC.md)** — SRS v1.3 architectural rules & constraints.
- **[Implementation Plan (`docs/IMPLEMENTATION_PLAN.md`)](docs/IMPLEMENTATION_PLAN.md)** — Completed phases & roadmap.

## Quick Start

### Frontend Only (Instant Study Mode — Zero Setup)
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Full-Stack Mode (MySQL + Spring Boot + Frontend)
```powershell
# 1. Start MySQL 8.0 on host port 3307
docker compose up -d

# 2. Run Spring Boot backend (port 8080)
cd backend
.\mvnw.cmd spring-boot:run

# 3. Run Vite frontend (port 5173)
cd ..\frontend
npm run dev
```
Demo accounts seeded automatically: `learner@nihongogo.local` / `password123` and `admin@nihongogo.local` / `admin1234`.
