# StraitLearn — Week 6 Capstone Prompt Playbook (AIM + MAP + OCEAN)

> **How to Use This File**: Always attach `#file:ARCHITECTURE.md` alongside each prompt below so Lovable and VS Code Copilot Chat (Agent mode) stay 100% aligned with **StraitLearn**'s data models, multilingual relatable pedagogy (Simple English, Igbo, Hausa, Yorùbá, Swahili), `localStorage` offline caching, and Week 6 deliverables.

---

## Prompt 1: Lovable UI/UX Prompt (Jargon-Free Multilingual React + Vite SPA + `localStorage`)

Paste this into **Lovable** first to generate the frontend UI/UX with mock data and `localStorage` persistence (no Lovable Cloud/Supabase):

```markdown
Scaffold a standard React + Vite + Tailwind CSS JavaScript/TypeScript SPA inside a client/ folder in this workspace (instead of Lovable), then implement the full StraitLearn UI/UX.

### AIM (Actor, Input, Mission)

- **Actor**: Senior Product Designer & Frontend Engineer building the UI/UX for **StraitLearn**, an SDG 4 (Quality Education) e-learning platform for underprivileged children in rural villages and underserved urban communities.
- **Input**: `#file:ARCHITECTURE.md` — requiring a standard **React + Vite + Tailwind CSS SPA** (`react-router-dom` with `src/pages/`, `src/components/`, `src/context/`, `src/services/`, `src/data/`, **not** TanStack Start and **not** Lovable Cloud/Supabase) with `localStorage` offline persistence and multilingual support (`EN` Simple English, `IG` Igbo, `HA` Hausa, `YO` Yorùbá, `SW` Swahili).
- **Mission**: Build a warm, welcoming, low-bandwidth-friendly React + Vite frontend for **StraitLearn** using plain, kid-friendly words (zero jargon), relatable everyday village/neighborhood stories, a language switcher, `localStorage` offline lesson saving, and the Guided Remedial Mastery quiz UI.

### MAP (Memory, Assets, Prompt / Actions)

- **Memory (Context & Constraints)**:
  - **Plain, Jargon-Free Copy Everywhere**: Never use academic or technical jargon in the UI (e.g., use _"Start Learning"_, _"Story Lesson"_, _"Quick Check"_, _"Helpful Hint"_, _"Saved on This Device"_ instead of _"Curriculum Module"_, _"Assessment"_, _"Remediation"_, or _"Local Cache"_).
  - **Relatable Everyday Scenarios & Local Languages**: Every sample course, lesson, and quiz in `src/data/mockData.js` must teach foundational skills (Numeracy, Literacy, Digital Safety, Everyday Science) using relatable rural/urban community stories (e.g., sharing mangoes, counting market change, measuring clean water, using a shared family phone safely) and include translations/hints in **Simple English (`EN`), Igbo (`IG`), Hausa (`HA`), Yorùbá (`YO`), and Swahili (`SW`)**.
  - **No Lovable Cloud / Supabase / Heavy Media**: Keep pages fast, lightweight, and icon/text-driven so children on modest phones or slow connections can load lessons effortlessly.
  - **Complete `localStorage` Persistence**: Persist `straitlearn_token`, `straitlearn_user`, `straitlearn_lang`, `straitlearn_offline_lessons`, `straitlearn_pending_sync`, and `straitlearn_bookmarks` in `localStorage` so lessons saved offline and quiz progress survive page refreshes and offline states.
- **Assets (Target Files)**:
  - `src/App.jsx` & `src/main.jsx` (`BrowserRouter` + `ProtectedRoute`)
  - `src/context/AuthContext.jsx` & `src/context/LearningContext.jsx` (`localStorage`-backed state, language switcher, offline lesson download, and pending sync queue)
  - `src/data/mockData.js` (rich sample courses, story lessons, and scenario quiz questions with `EN`, `IG`, `HA`, `YO`, `SW` translations and encouraging hints)
  - `src/services/api.js` (clean adapter functions wrapping mock data now and ready for `VITE_API_URL` fetch calls later)
  - `src/components/Navbar.jsx`, `src/components/LanguageSelector.jsx`, `src/components/OfflineBanner.jsx`, `src/components/CourseCard.jsx`, `src/components/ProtectedRoute.jsx`
  - `src/pages/LandingPage.jsx` (warm StraitLearn SDG 4 welcome, language picker, "Start Learning Free" button, quick demo role buttons for Student & Teacher)
  - `src/pages/CatalogPage.jsx` (subject & age/grade filters, search bar, reading-time badges, bookmark button)
  - `src/pages/LessonReaderPage.jsx` (distraction-free reading screen with **"Everyday Story"**, **"Step-by-Step Lesson"**, and **"Real-Life Example"** cards, text-size toggle `A- / A+`, language toggle, **"Save Offline to Phone"** button, and **"Try Quick Check"** button)
  - `src/pages/QuizPracticePage.jsx` (**Guided Remedial Mastery UI**: scenario-based multiple-choice questions; when score `< 70%`, shows warm encouragement, step-by-step **"Helpful Hints"** in the child's selected language, and a **"Try Again"** button)
  - `src/pages/StudentDashboardPage.jsx` (stars/badges for mastered lessons, lessons in progress, and offline-saved lessons list from `localStorage`)
  - `src/pages/EducatorAdminPage.jsx` (teacher/educator screen to add courses, story lessons, translations, and quiz questions with helpful hints)
  - `src/pages/LoginPage.jsx` & `src/pages/RegisterPage.jsx`
- **Prompt / Actions (Step-by-Step Execution)**:
  1. Build a standard React + Vite + Tailwind CSS SPA with clean, high-contrast, child-friendly styling and responsive mobile layout.
  2. Create `src/data/mockData.js` with relatable, jargon-free lessons and scenario quizzes translated across `EN`, `IG`, `HA`, `YO`, and `SW`.
  3. Implement `AuthContext` and `LearningContext` with full `localStorage` persistence (`straitlearn_lang`, `straitlearn_offline_lessons`, `straitlearn_pending_sync`, `straitlearn_bookmarks`).
  4. Build all 8 pages and shared components connected through `src/services/api.js`, verifying that saving a lesson offline, switching languages, and scoring `< 70%` on a quiz all work smoothly.

### OCEAN (Output, Constraints, Evaluation, Alternatives, Next Steps)

- **Output**: Complete React + Vite SPA code with mock multilingual data, `localStorage` offline persistence, and clean `src/services/api.js` hooks.
- **Constraints**:
  - Standard React + Vite SPA only (no TanStack Start, no Supabase/Lovable Cloud).
  - Zero unnecessary jargon or complex grammar in student-facing copy.
- **Evaluation Criteria**:
  - Switching between Simple English, Igbo, Hausa, Yorùbá, and Swahili updates lesson stories/hints immediately.
  - Clicking "Save Offline to Phone" stores the lesson in `localStorage` and displays it on `StudentDashboardPage`.
  - Scoring below `70%` on `QuizPracticePage` unlocks step-by-step hints and a retry flow.
- **Alternatives**:
  - Include a "Compare with Simple English" toggle on translated lessons so bilingual learners can read local language and English side by side.
- **Next Steps**:
  - Sync the Lovable project to a new GitHub repo (`straitlearn`), disconnect Lovable sync after cloning, and build `api/` in VS Code.
```

---

## Prompt 2: VS Code Copilot Agent — Monorepo Setup & Backend (`api/`) Implementation

After syncing Lovable to your new GitHub repo and cloning it locally, open VS Code, switch Copilot Chat to **Agent mode** (`Plan` or `Interactive` + `Assisted permissions`), attach `#file:ARCHITECTURE.md`, and paste:

```markdown
### AIM (Actor, Input, Mission)

- **Actor**: Senior Full-Stack TypeScript & NestJS/Prisma Engineer working in VS Code Agent mode on the **StraitLearn** repository.
- **Input**: `#file:ARCHITECTURE.md` and the cloned frontend files in the workspace root.
- **Mission**: Reorganize the repository into a clean monorepo (`client/` for the React + Vite frontend and `api/` for the NestJS + Prisma + Neon PostgreSQL backend), implement the Prisma schema and seed data (with relatable, jargon-free lessons and `EN`/`IG`/`HA`/`YO`/`SW` translations), build all NestJS modules, and run the initial Prisma migration.

### MAP (Memory, Assets, Prompt / Actions)

- **Memory (Context & Constraints)**:
  - Move existing frontend files into `client/` cleanly without breaking `client/package.json`, and ensure root `.gitignore` ignores `.env`, `api/.env`, `client/.env`, `node_modules/`, and `dist/`.
  - Match `#file:ARCHITECTURE.md` exactly: `Role` (`STUDENT`, `EDUCATOR`, `ADMIN`), `LanguageCode` (`EN`, `IG`, `HA`, `YO`, `SW`), `User`, `Course`, `Lesson` (`storyScenario`, `explanationBody`, `everydayExample`, `translations`), `QuizQuestion` (`remedialHint`, `translations`), `LessonProgress`, and `QuizAttempt`.
  - Compute quiz scores, `70%` mastery status, and `remedialHints` authoritatively on the backend in `QuizzesService` (`MasteryEvaluator`); never expose `correctOptionIndex` in public `GET /lessons/:id` responses.
  - Enable global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` and CORS in `api/src/main.ts`.
- **Assets (Target Files)**:
  - `client/` (moved React + Vite SPA)
  - `api/prisma/schema.prisma` & `api/prisma/seed.ts` (seeding demo Student & Educator accounts plus 3+ relatable, jargon-free courses with `EN`/`IG`/`HA`/`YO`/`SW` translations and scenario quiz questions)
  - `api/src/prisma/prisma.module.ts` & `api/src/prisma/prisma.service.ts`
  - `api/src/auth/` (`auth.module.ts`, `auth.controller.ts`, `auth.service.ts`, `jwt.strategy.ts`, `jwt-auth.guard.ts`, `roles.decorator.ts`, `roles.guard.ts`, DTOs)
  - `api/src/courses/` (`courses.module.ts`, `courses.controller.ts`, `courses.service.ts`, DTOs)
  - `api/src/lessons/` (`lessons.module.ts`, `lessons.controller.ts`, `lessons.service.ts`, DTOs)
  - `api/src/progress/` (`progress.module.ts`, `progress.controller.ts`, `progress.service.ts`, `POST /progress/sync` DTOs)
  - `api/src/quizzes/` (`quizzes.module.ts`, `quizzes.controller.ts`, `quizzes.service.ts`, `mastery-evaluator.ts`, DTOs)
  - `api/src/app.module.ts`, `api/src/main.ts`, `api/.env.example`
- **Prompt / Actions (Step-by-Step Execution)**:
  1. Move the Lovable frontend into `client/` and initialize `api/` with NestJS, Prisma, `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `bcrypt`, `class-validator`, and `class-transformer`.
  2. Write `api/prisma/schema.prisma` and `api/prisma/seed.ts` with relatable rural/urban everyday learning scenarios and `EN`/`IG`/`HA`/`YO`/`SW` translations.
  3. Implement pure `evaluateQuizSubmission(questions, answers, passingThreshold)` in `api/src/quizzes/mastery-evaluator.ts`.
  4. Implement `AuthModule`, `CoursesModule`, `LessonsModule`, `ProgressModule` (`GET /progress/me`, `POST /progress/sync`), and `QuizzesModule` (`POST /quizzes/lessons/:lessonId/submit`).
  5. Run `npx prisma migrate dev --name init_straitlearn`, `npx prisma db seed`, and `npm run build` inside `api/`.

### OCEAN (Output, Constraints, Evaluation, Alternatives, Next Steps)

- **Output**: Organized `client/` + `api/` monorepo with migrated schema, seeded multilingual lessons, and compiling NestJS modules.
- **Constraints**:
  - Never commit `.env` secrets; create `.env.example` files instead.
  - Protect all `EDUCATOR` / `ADMIN` write endpoints with `JwtAuthGuard` + `RolesGuard`.
- **Evaluation Criteria**:
  - `client/` builds cleanly via `npm run build`.
  - `api/` migrates, seeds, and builds with zero TypeScript errors.
- **Alternatives**:
  - If `api/.env` does not have my Neon `DATABASE_URL` yet, pause and ask me to add it before running `npx prisma migrate dev`.
- **Next Steps**:
  - Connect `client/src/services/api.js` and `localStorage` offline sync to the live NestJS endpoints.
```

---

## Prompt 3: VS Code Copilot Agent — Connect `client/` (`localStorage` + Live API Integration)

Attach `#file:ARCHITECTURE.md`, `#file:client/src/services/api.js`, and `#file:client/src/context/LearningContext.jsx` in VS Code Copilot Chat (Agent mode) and paste:

```markdown
### AIM (Actor, Input, Mission)

- **Actor**: Full-Stack Engineer connecting **StraitLearn**'s `client/` SPA to the NestJS `api/`.
- **Input**: `#file:ARCHITECTURE.md`, `client/src/services/api.js`, `client/src/context/AuthContext.jsx`, `client/src/context/LearningContext.jsx`, and `api/src/` controllers.
- **Mission**: Wire `client/` to `import.meta.env.VITE_API_URL || 'http://localhost:3000'` while keeping full `localStorage` offline lesson caching, multilingual rendering (`EN`/`IG`/`HA`/`YO`/`SW`), and automatic sync of queued offline progress via `POST /progress/sync`.

### MAP (Memory, Assets, Prompt / Actions)

- **Memory (Context & Constraints)**:
  - Keep all student-facing status messages warm, plain, and jargon-free (e.g., _"Saved on your device — you can read this without internet"_ or _"Waking up your classroom... please wait a few seconds"_ during Render/Neon free-tier cold starts).
  - When a child saves a lesson offline, store the full lesson + quiz questions in `straitlearn_offline_lessons` in `localStorage` so `LessonReaderPage` and `QuizPracticePage` still function offline.
  - When online (or upon login / `window` `'online'` event), flush `straitlearn_pending_sync` to `POST /progress/sync` and refresh `GET /progress/me`.
- **Assets (Target Files)**:
  - `client/.env.example`
  - `client/src/services/api.js`
  - `client/src/context/AuthContext.jsx` & `client/src/context/LearningContext.jsx`
  - `client/src/components/OfflineBanner.jsx` & `client/src/components/LanguageSelector.jsx`
  - `client/src/pages/` (`CatalogPage.jsx`, `LessonReaderPage.jsx`, `QuizPracticePage.jsx`, `StudentDashboardPage.jsx`, `EducatorAdminPage.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`)
- **Prompt / Actions (Step-by-Step Execution)**:
  1. Match all request/response payloads in `client/src/services/api.js` to `api/src/` controllers and DTOs.
  2. Update `LearningContext.jsx` to support offline lesson caching in `localStorage` and background sync to `POST /progress/sync`.
  3. Ensure language selection (`EN`, `IG`, `HA`, `YO`, `SW`) persists in `straitlearn_lang` and gracefully falls back to Simple English if a specific field translation is missing.
  4. Run `npm run build` in `client/` and verify zero build errors.

### OCEAN (Output, Constraints, Evaluation, Alternatives, Next Steps)

- **Output**: Fully integrated `client/` wired to `api/` with `localStorage` offline support and verified build.
- **Constraints**:
  - Never commit `client/.env`.
  - Keep UI text free of technical jargon.
- **Evaluation Criteria**:
  - End-to-end login, course browsing, multilingual lesson reading, quiz submission with `< 70%` remedial hints, and offline progress sync work cleanly.
- **Alternatives**:
  - Keep `mockData.js` as a graceful read-only fallback if a first-time visitor opens the app before the free-tier API finishes waking up.
- **Next Steps**:
  - Write unit and end-to-end tests in `api/` for Week 6 grading.
```

---

## Prompt 4: VS Code Copilot Agent — Unit & End-to-End Test Suite (`api/`)

Attach `#file:ARCHITECTURE.md` in VS Code Copilot Chat (Agent mode) and paste:

```markdown
### AIM (Actor, Input, Mission)

- **Actor**: QA & Backend Test Engineer writing Jest unit tests (`api/src/**/*.spec.ts`) and Supertest end-to-end tests (`api/test/*.e2e-spec.ts`) for **StraitLearn**.
- **Input**: `#file:ARCHITECTURE.md`, `api/src/quizzes/`, `api/src/progress/`, `api/src/courses/`, and `api/test/`.
- **Mission**: Create comprehensive unit and e2e tests covering StraitLearn's highest-risk rules—role-based access control (`STUDENT` vs `EDUCATOR`), server-side quiz mastery (`>= 70%` vs `< 70%` guided remedial hints), and offline `localStorage` progress sync—and verify all tests pass.

### MAP (Memory, Assets, Prompt / Actions)

- **Memory (Context & Constraints)**:
  - Unit tests must mock `PrismaService` so they run fast with zero database dependency.
  - E2e tests must exercise the full NestJS HTTP pipeline (`ValidationPipe`, `JwtAuthGuard`, `RolesGuard`) via Supertest to prove `401` unauthenticated rejection, `403` student rejection on educator endpoints, `400` invalid DTO rejection, and accurate quiz/progress responses.
- **Assets (Target Files)**:
  - `api/src/quizzes/mastery-evaluator.spec.ts` (testing `>= 70%` pass, `< 70%` remedial hint generation, boundary scores)
  - `api/src/progress/progress.service.spec.ts` (mocked `PrismaService` testing `bestScore` preservation and offline sync deduplication)
  - `api/test/straitlearn.e2e-spec.ts` (Supertest e2e tests for auth, role guards, lesson quiz submission with remedial hints, and `POST /progress/sync`)
- **Prompt / Actions (Step-by-Step Execution)**:
  1. Inspect `api/package.json` and `api/test/jest-e2e.json`.
  2. Implement `mastery-evaluator.spec.ts`, `progress.service.spec.ts`, and `test/straitlearn.e2e-spec.ts`.
  3. Run `npm test` and `npm run test:e2e` inside `api/` until all tests pass cleanly.

### OCEAN (Output, Constraints, Evaluation, Alternatives, Next Steps)

- **Output**: Passing Jest unit and e2e test suites in `api/` plus a summary of verified test cases.
- **Constraints**:
  - Clean up any e2e test records in `afterAll` so database state remains tidy.
- **Evaluation Criteria**:
  - Both `npm test` and `npm run test:e2e` pass with exit code `0`.
- **Alternatives**:
  - Test both English and translated (`IG`/`HA`/`YO`/`SW`) remedial hint responses in `mastery-evaluator.spec.ts`.
- **Next Steps**:
  - Add deployment configs and finalize Week 6 documentation (`README.md`, `DEPLOYMENT.md`, and Google Doc submission draft).
```

---

## Prompt 5: VS Code Copilot Agent — Free-Tier Deployment & Week 6 Documentation

Attach `#file:ARCHITECTURE.md` in VS Code Copilot Chat (Agent mode) and paste:

```markdown
### AIM (Actor, Input, Mission)

- **Actor**: Lead Full-Stack Engineer & Technical Writer preparing **StraitLearn** for free-tier deployment (Neon + Render + Vercel) and Week 6 Capstone submission.
- **Input**: `#file:ARCHITECTURE.md`, completed `api/` and `client/` codebases, and Week 6 Capstone Submission requirements.
- **Mission**: Generate `client/vercel.json`, `README.md`, `DEPLOYMENT.md`, and `SUBMISSION_GOOGLE_DOC.md` so the repository is deployment-ready and all Week 6 documentation deliverables are complete.

### MAP (Memory, Assets, Prompt / Actions)

- **Memory (Context & Constraints)**:
  - Include `client/vercel.json` rewriting all SPA routes to `/index.html` so page refreshes on deep routes never return `404`.
  - Document exact Render commands (`npm install && npx prisma generate && npm run build` and `npx prisma migrate deploy && node dist/main.js`), Neon PostgreSQL setup, CORS (`CLIENT_URL`), and free-tier cold-start handling.
  - Align `README.md` and `SUBMISSION_GOOGLE_DOC.md` with the Week 6 grading rubric (Presentation & Documentation 50%, Core Functionality 25%, UI/UX 10%, Code Quality 5%, Testing & Deployment 5%, Advanced Feature 5%).
- **Assets (Target Files)**:
  - `client/vercel.json`
  - `README.md` (StraitLearn SDG 4 story, plain-language & multilingual `EN`/`IG`/`HA`/`YO`/`SW` design, Guided Remedial Mastery Engine, `localStorage` offline support, setup & test commands, demo credentials, live URL & screenshot placeholders)
  - `DEPLOYMENT.md` (step-by-step Neon + Render + Vercel deployment guide and troubleshooting)
  - `SUBMISSION_GOOGLE_DOC.md` (ready-to-copy Google Doc submission text + 5–7 minute pitch/walkthrough script)
- **Prompt / Actions (Step-by-Step Execution)**:
  1. Create `client/vercel.json` for SPA routing.
  2. Write `README.md`, `DEPLOYMENT.md`, and `SUBMISSION_GOOGLE_DOC.md` referencing `#file:ARCHITECTURE.md` and exact scripts in `api/package.json` and `client/package.json`.
  3. Run `git status` to verify no `.env` files or secrets are tracked.

### OCEAN (Output, Constraints, Evaluation, Alternatives, Next Steps)

- **Output**: `client/vercel.json`, `README.md`, `DEPLOYMENT.md`, and `SUBMISSION_GOOGLE_DOC.md` created cleanly in the workspace.
- **Constraints**:
  - Never include real passwords, `DATABASE_URL` strings, or `JWT_SECRET` values in any file.
- **Evaluation Criteria**:
  - All commands, environment variable names, and routes match the actual codebase accurately.
- **Alternatives**:
  - Include a 5–7 minute pitch script in `SUBMISSION_GOOGLE_DOC.md` highlighting how StraitLearn helps rural and urban underprivileged children learn in their own everyday context and language.
- **Next Steps**:
  - Push to GitHub, deploy Neon → Render → Vercel, capture screenshots of the live app, and submit your Google Doc link.
```
