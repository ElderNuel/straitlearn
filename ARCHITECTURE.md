# StraitLearn — System Architecture & Design Document (SDG 4: Quality Education)

## 1. Purpose, Learners & Core Design Philosophy
**StraitLearn** is a free, accessible e-learning web platform built for underprivileged children in rural villages and underserved urban communities (aligned with **UN SDG 4: Quality Education**).

### Real-World Learner Constraints Addressed
1. **Plain, Jargon-Free Language**: No complex academic jargon or confusing technical terms anywhere in the student UI. Every button, instruction, lesson, and quiz hint uses warm, simple, encouraging words that a child can read independently.
2. **Culturally Relatable Everyday Scenarios**: Concepts are taught through familiar community stories—such as counting change at a local market, measuring water or grain at home, sharing fruit among siblings, or staying safe on a shared family smartphone.
3. **Multilingual Concept & Hint Support**: Lessons and remedial hints support **Simple English** alongside **Igbo, Hausa, Yorùbá, and Swahili** (`en`, `ig`, `ha`, `yo`, `sw`) so children can switch languages or read translated key takeaways and hints in a language spoken at home.
4. **Low-Bandwidth & Offline-Resilient Architecture**: Built as a lightweight React + Vite Single-Page Application (SPA) with zero heavy video dependencies, fast text-first rendering, and `localStorage` offline caching + background progress sync for intermittent mobile data connections.

---

## 2. High-Level System Architecture

```text
+-------------------------------------------------------------------+
|                     CLIENT (Vercel Free Tier)                     |
|            React + Vite + Tailwind CSS SPA (`client/`)            |
|                                                                   |
|  - Simple UI + Language Switcher (EN / IG / HA / YO / SW)         |
|  - Lesson Reader (Relatable Story + Everyday Example + Tip)       |
|  - Guided Remedial Mastery Quiz UI                                |
|  - `localStorage` Offline Store:                                  |
|      * `straitlearn_token` & `straitlearn_user`                   |
|      * `straitlearn_lang` (preferred language code)               |
|      * `straitlearn_offline_lessons` (cached lessons + quizzes)   |
|      * `straitlearn_pending_sync` (queued offline progress/quiz)  |
|      * `straitlearn_bookmarks`                                    |
+---------------------------------+---------------------------------+
                                  |
                                  | HTTPS REST JSON (`VITE_API_URL`)
                                  | Authorization: Bearer <JWT>
                                  v
+-------------------------------------------------------------------+
|                   BACKEND API (Render Free Tier)                  |
|                  NestJS + TypeScript (`api/`)                     |
|                                                                   |
|  - Global `ValidationPipe` (whitelist, transform) + CORS          |
|  - `AuthModule`: JWT Strategy, `JwtAuthGuard`, `RolesGuard`       |
|  - `CoursesModule` & `LessonsModule` (multilingual story content) |
|  - `QuizzesModule` + `MasteryEvaluator` (server-side scoring &    |
|    Guided Remedial Mastery hints when score < 70%)                |
|  - `ProgressModule` (`POST /progress/sync` offline reconciliation)|
+---------------------------------+---------------------------------+
                                  |
                                  | Prisma ORM (`@prisma/client`)
                                  v
+-------------------------------------------------------------------+
|                 DATABASE (Neon Free Tier Postgres)                |
|             Versioned Schema via `prisma migrate deploy`          |
|  Tables: User, Course, Lesson, QuizQuestion, QuizAttempt,         |
|          LessonProgress                                           |
+-------------------------------------------------------------------+
```

---

## 3. Monorepo Folder Structure

```text
straitlearn/
├── api/                                # NestJS + Prisma Backend
│   ├── prisma/
│   │   ├── schema.prisma               # Relational data model & enums
│   │   ├── seed.ts                     # Multilingual relatable sample lessons & users
│   │   └── migrations/                 # Versioned SQL migrations
│   ├── src/
│   │   ├── prisma/                     # PrismaService & PrismaModule
│   │   ├── auth/                       # JWT login/register, JwtAuthGuard, RolesGuard, @Roles
│   │   ├── courses/                    # Subject & grade-level catalog endpoints
│   │   ├── lessons/                    # Story-based lessons & translations
│   │   ├── quizzes/                    # Practice checks & MasteryEvaluator (unit-tested)
│   │   ├── progress/                   # Learner progress & offline `localStorage` sync
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   │   └── straitlearn.e2e-spec.ts     # Supertest end-to-end API & guard tests
│   └── .env.example
├── client/                             # React + Vite + Tailwind Frontend
│   ├── src/
│   │   ├── components/                 # Navbar, LanguageSelector, OfflineBanner, CourseCard
│   │   ├── context/                    # AuthContext & LearningContext (`localStorage` sync)
│   │   ├── data/                       # Initial seed/fallback mock lessons (EN/IG/HA/YO/SW)
│   │   ├── pages/                      # Landing, Catalog, LessonReader, QuizPractice, Dashboard, EducatorAdmin
│   │   ├── services/                   # Centralized API client (`api.js`)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json                     # SPA fallback rewrite to /index.html
│   └── .env.example
├── ARCHITECTURE.md                     # This system design document
├── DEPLOYMENT.md                       # Render + Neon + Vercel deployment guide
├── PROMPTS.md                          # Structured AIM + MAP + OCEAN prompt playbook
└── README.md                           # Project overview, setup, screenshots, live links
```

---

## 4. Database Schema Design (`api/prisma/schema.prisma`)

### Enums
* **`Role`**: `STUDENT`, `EDUCATOR`, `ADMIN`
* **`LanguageCode`**: `EN` (Simple English), `IG` (Igbo), `HA` (Hausa), `YO` (Yorùbá), `SW` (Swahili)

### Models
1. **`User`**
   * `id` (`Int @id @default(autoincrement())`)
   * `name` (`String`)
   * `email` (`String @unique`)
   * `passwordHash` (`String`)
   * `role` (`Role @default(STUDENT)`)
   * `preferredLanguage` (`LanguageCode @default(EN)`)
   * `createdAt` (`DateTime @default(now())`)
2. **`Course`**
   * `id` (`Int @id @default(autoincrement())`)
   * `title` (`String`) — e.g., *"Everyday Market Math"*, *"Reading & Stories"*, *"Safe Phone & Computer Basics"*
   * `subject` (`String`) — e.g., `"Numeracy"`, `"Literacy"`, `"Digital Skills"`, `"Everyday Science"`
   * `gradeLevel` (`String`) — e.g., `"Primary 1–3"`, `"Primary 4–6"`
   * `description` (`String`) — simple, jargon-free summary
   * `translations` (`Json?`) — optional `{ ig, ha, yo, sw }` title/description map
   * `lessons` (`Lesson[]`)
3. **`Lesson`**
   * `id` (`Int @id @default(autoincrement())`)
   * `courseId` (`Int`, FK → `Course`)
   * `orderIndex` (`Int`)
   * `title` (`String`)
   * `storyScenario` (`String`) — relatable village/neighborhood story introducing the idea
   * `explanationBody` (`String`) — clear step-by-step lesson in plain words
   * `everydayExample` (`String`) — concrete worked example from daily life
   * `translations` (`Json?`) — `{ ig, ha, yo, sw }` localized `title`, `storyScenario`, `explanationBody`, and `everydayExample`
   * `estimatedMinutes` (`Int @default(5)`)
   * `questions` (`QuizQuestion[]`)
   * `progressRecords` (`LessonProgress[]`)
4. **`QuizQuestion`**
   * `id` (`Int @id @default(autoincrement())`)
   * `lessonId` (`Int`, FK → `Lesson`)
   * `prompt` (`String`) — simple scenario-based question
   * `options` (`String[]`) — 3–4 clear choices
   * `correctOptionIndex` (`Int`)
   * `remedialHint` (`String`) — step-by-step encouraging hint shown when the child gets it wrong
   * `translations` (`Json?`) — `{ ig, ha, yo, sw }` localized `prompt`, `options`, and `remedialHint`
5. **`LessonProgress`**
   * `id` (`Int @id @default(autoincrement())`)
   * `userId` (`Int`, FK → `User`)
   * `lessonId` (`Int`, FK → `Lesson`)
   * `completed` (`Boolean @default(false)`)
   * `mastered` (`Boolean @default(false)`) — `true` once quiz score `>= 70%`
   * `bestScore` (`Int @default(0)`)
   * `attemptsCount` (`Int @default(0)`)
   * `updatedAt` (`DateTime @updatedAt`)
   * `@@unique([userId, lessonId])`
6. **`QuizAttempt`**
   * `id` (`Int @id @default(autoincrement())`)
   * `userId` (`Int`, FK → `User`)
   * `lessonId` (`Int`, FK → `Lesson`)
   * `score` (`Int`)
   * `passed` (`Boolean`)
   * `createdAt` (`DateTime @default(now())`)

---

## 5. Standout Advanced Feature: Guided Remedial Mastery Engine
Unlike static quiz forms that just mark answers "wrong," StraitLearn evaluates submissions on the backend (`MasteryEvaluator`) using a **70% mastery threshold**:
* **When `score >= 70%`**: The lesson is marked `mastered: true`, `bestScore` is updated if higher, and the child receives warm praise and unlocks the next lesson.
* **When `score < 70%`**: The lesson stays `completed: true, mastered: false`, and the API returns targeted, step-by-step **Guided Remedial Hints** (in the learner's chosen language: Simple English, Igbo, Hausa, Yorùbá, or Swahili) explaining the everyday scenario behind each missed question before inviting the child to try again.

---

## 6. API Contract Overview

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new `STUDENT` or `EDUCATOR` with preferred language |
| `POST` | `/auth/login` | Public | Authenticate and return JWT `access_token` + user profile |
| `GET` | `/courses` | Public | List courses (filterable by `subject`, `gradeLevel`, `search`) |
| `POST` | `/courses` | `EDUCATOR`, `ADMIN` | Create a new course with optional local-language translations |
| `GET` | `/courses/:id/lessons` | Public | List ordered lessons in a course |
| `GET` | `/lessons/:id` | Public | Fetch full lesson (`storyScenario`, `explanationBody`, `everydayExample`, translations, questions without `correctOptionIndex`) |
| `POST` | `/lessons` | `EDUCATOR`, `ADMIN` | Create a lesson + scenario quiz questions |
| `POST` | `/quizzes/lessons/:lessonId/submit` | Authenticated (`STUDENT`+) | Server-side grade answers, record `QuizAttempt`, update `LessonProgress`, return score + remedial hints if `< 70%` |
| `GET` | `/progress/me` | Authenticated | Fetch learner's `LessonProgress` records |
| `POST` | `/progress/sync` | Authenticated | Reconcile offline `localStorage` progress & quiz attempts when connectivity returns |

---

## 7. Security, Testing & Free-Tier Deployment Decisions
* **Security**: Passwords hashed with `bcrypt`; JWT verified via `JwtAuthGuard`; write endpoints guarded by `RolesGuard` + `@Roles(Role.EDUCATOR, Role.ADMIN)`; quiz answers never exposed in public `GET /lessons/:id` responses.
* **Testing Strategy**:
  * **Unit Tests (`*.spec.ts`)**: Pure tests for `MasteryEvaluator` (`>= 70%` mastery vs `< 70%` remedial hints, boundary scores) and `ProgressService` (mocked `PrismaService` verifying `bestScore` monotonicity and offline sync idempotency).
  * **End-to-End Tests (`test/straitlearn.e2e-spec.ts`)**: Supertest HTTP tests proving unauthenticated (`401`) and `STUDENT` (`403`) access rejections on educator routes, valid lesson creation by `EDUCATOR`, quiz submission with remedial hint responses, and `POST /progress/sync`.
* **Free-Tier Hosting Trade-offs**:
  * **Neon PostgreSQL** (no 30-day expiry; scales to zero after 5 min idle) + **Render Web Service** (spins down after 15 min idle) + **Vercel** (instant static CDN).
  * **Mitigation**: `client/` stores downloaded lessons in `localStorage` and displays a friendly, plain-language status message (*"Waking up your classroom... please wait a few seconds"*) during cold starts.