### CAPSTONE GROUNDING BLOCK (SDG 4: QUALITY EDUCATION)
* **Project**: E-Learning Platform for Underprivileged Children (Solo Week 6 Capstone — **not** a library management system).
* **Mission & UX Principle**: Deliver free, accessible, low-bandwidth-friendly foundational education (literacy, numeracy, digital skills, science) with clear typography, lightweight pages, encouraging feedback, and mobile-first responsiveness for modest devices and intermittent connections.
* **Tech Stack & Free-Tier Hosting**:
  * **Frontend (`client/`)**: React + Vite + Tailwind CSS (deployed on Vercel free tier; configured via `VITE_API_URL`).
  * **Backend (`api/`)**: NestJS + TypeScript (deployed on Render free web service; build: `npm install --include=dev && npx prisma generate && npm run build`; start: `npx prisma migrate deploy && npm run start:prod`).
  * **Database**: PostgreSQL on Neon free tier via Prisma ORM (`schema.prisma` + versioned migrations).
* **Core Domain Models & Roles**:
  * `Role` enum: `STUDENT`, `EDUCATOR`, `ADMIN`
  * `User` (auth with JWT + role guards), `Course` (subject, gradeLevel, description), `Lesson` (courseId, title, summary, contentBody, orderIndex, estimatedMinutes), `Enrollment` / `LessonProgress` (userId, lessonId, completed, score, updatedAt)
  * **Standout Advanced Feature**: **Guided Remedial Mastery Engine** — each lesson includes a quick practice check (`QuizQuestion` / `QuizAttempt`); when a student scores below the mastery threshold (e.g., `< 70%`), the system server-side unlocks targeted step-by-step hints and a remedial micro-practice set before marking the lesson mastered.
* **Engineering & Security Standards**:
  * Validate all incoming payloads with NestJS DTOs (`class-validator` + global `ValidationPipe`) and enforce `JwtAuthGuard` + `RolesGuard` (`@Roles(...)`) on educator/admin endpoints.
  * Return consistent HTTP status codes (`201`, `200`, `400`, `401`, `403`, `404`, `409`) and never trust client-supplied scores or role flags.
  * **Strict Repo Hygiene**: Never commit `.env` files, API keys, or `JWT_SECRET` to Git; keep `.gitignore` clean.
* **Required Tests & Capstone Deliverables**:
  * Unit tests (`api/src/**/*.spec.ts`) covering service logic & remedial mastery scoring with mocked `PrismaService`.
  * End-to-end tests (`api/test/*.e2e-spec.ts`) covering auth, role protection (`STUDENT` vs `EDUCATOR`/`ADMIN`), lesson progress, and quiz submission.
  * Complete `README.md` (features, tech stack, local setup, architecture/system design rationale, screenshots) and `DEPLOYMENT.md` (Render + Neon + Vercel deployment steps & cold-start notes) ready for Google Doc submission.