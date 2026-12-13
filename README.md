# StraitLearn — Free, Offline-Ready Learning for Every Child (SDG 4)

**StraitLearn** is a full-stack e-learning web platform built for underprivileged children in rural villages and underserved urban communities. Aligned with **UN Sustainable Development Goal 4 (Quality Education)**, StraitLearn makes foundational learning—numeracy, literacy, everyday science, and safe phone/digital basics—simple, relatable, and accessible even on low-end devices and unstable internet connections.

---

## Live Links & Demo

- **Frontend App (Vercel)**: `https://straitlearn.vercel.app`
- **Backend API (Render)**: `https://straitlearn.onrender.com`
- **System Architecture**: See [`ARCHITECTURE.md`](./ARCHITECTURE.md)
- **Deployment Guide**: See [`DEPLOYMENT.md`](./DEPLOYMENT.md)

---

## Why StraitLearn Exists

Children in rural villages and neglected urban neighborhoods often face three barriers to digital learning:

1. **Confusing academic jargon** on screens that assume fluent technical English.
2. **Foreign examples** that feel disconnected from daily village or neighborhood life.
3. **Expensive mobile data and weak network coverage** that break heavy video-based apps.

**StraitLearn solves all three:**

- **Zero Jargon, Plain Language**: Every button, lesson, and quiz hint uses warm, everyday words a child can read independently (_"Start Learning"_, _"Story Lesson"_, _"Helpful Hint"_, _"Saved on This Device"_).
- **Relatable Everyday Scenarios**: Concepts are taught through familiar community stories—counting change at a local market, sharing fruit among siblings, measuring clean water, or using a shared family smartphone safely.
- **Multilingual Support (`EN` / `IG` / `HA` / `YO` / `SW`)**: Learners can switch seamlessly between **Simple English**, **Igbo**, **Hausa**, **Yorùbá**, and **Swahili** to read stories and step-by-step hints in a language spoken at home.
- **Low-Bandwidth & Offline-Resilient (`localStorage`)**: Lightweight text-first UI with zero heavy video bloat. Children can save lessons onto their phone/browser (`localStorage`) and complete practice checks offline, syncing progress automatically when connectivity returns.

---

## Core Features & Standout Advanced Feature

### 1. Core Platform Capabilities

- **Subject & Grade Catalog**: Browse foundational lessons across _Numeracy_, _Literacy_, _Digital Safety_, and _Everyday Science_ with clear reading-time badges and search/filter controls.
- **Distraction-Free Story Lesson Reader**: Each lesson is structured into three easy cards—**Everyday Story**, **Step-by-Step Lesson**, and **Real-Life Example**—with adjustable text size (`A- / A+`), a language switcher, and one-tap **Save Offline to Device**.
- **Offline Persistence & Background Sync**: Saves downloaded lessons, bookmarks, language preference, and queued quiz results in `localStorage` and reconciles them with the backend via `POST /progress/sync`.
- **Role-Based Access (`STUDENT`, `EDUCATOR`, `ADMIN`)**: JWT authentication and NestJS role guards allow students to track stars/progress while educators create new courses, translated story lessons, and scenario quizzes.

### 2. Standout Advanced Feature: Guided Remedial Mastery Engine

Instead of simply marking a child's answer "wrong," StraitLearn evaluates quiz submissions server-side (`MasteryEvaluator`) against a **70% mastery threshold**:

- **Mastered (`>= 70%`)**: Awards a mastery star, updates `bestScore`, and unlocks the next lesson.
- **Needs Practice (`< 70%`)**: Keeps the lesson open, delivers encouraging, step-by-step **Guided Remedial Hints** (in the learner's chosen language: Simple English, Igbo, Hausa, Yorùbá, or Swahili) explaining the real-life scenario behind each missed question, and invites the child to try again.

---

## Tech Stack

| Layer                    | Technology                                 | Rationale                                                                                                     |
| :----------------------- | :----------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| **Frontend (`client/`)** | React, Vite, Tailwind CSS                  | Fast, lightweight SPA with instant client-side routing and `localStorage` offline persistence                 |
| **Backend (`api/`)**     | NestJS, TypeScript                         | Modular controllers, services, DTO validation (`class-validator`), and JWT + Role guards                      |
| **Database & ORM**       | PostgreSQL (Neon), Prisma ORM              | Relational data integrity with versioned migrations (`prisma migrate deploy`) and permanent free-tier storage |
| **Testing**              | Jest, Supertest                            | Isolated unit tests for mastery scoring/progress sync + HTTP end-to-end tests for auth & role guards          |
| **Deployment**           | Vercel (Frontend), Render (API), Neon (DB) | Zero-cost cloud hosting with SPA rewrites and automated Prisma migration deployment                           |

---

## Repository Structure

```text
straitlearn/
├── api/                         # NestJS + Prisma + PostgreSQL backend
│   ├── prisma/                  # schema.prisma, migrations/, and multilingual seed.ts
│   ├── src/
│   │   ├── auth/                # JWT login/register, JwtAuthGuard, RolesGuard, @Roles
│   │   ├── courses/             # Subject & grade-level catalog endpoints
│   │   ├── lessons/             # Story lessons & EN/IG/HA/YO/SW translations
│   │   ├── quizzes/             # Quiz submission & Guided Remedial Mastery Engine
│   │   └── progress/            # Learner progress tracking & offline sync
│   └── test/                    # Supertest end-to-end tests
├── client/                      # React + Vite + Tailwind CSS SPA
│   ├── src/
│   │   ├── components/          # Navbar, LanguageSelector, OfflineBanner, CourseCard
│   │   ├── context/             # AuthContext & LearningContext (localStorage sync)
│   │   ├── pages/               # Landing, Catalog, LessonReader, QuizPractice, Dashboard, EducatorAdmin
│   │   └── services/            # Centralized API client (api.js)
│   └── vercel.json              # SPA route rewrite rule
├── ARCHITECTURE.md              # Detailed system design & database schema document
├── DEPLOYMENT.md                # Production deployment & free-tier cold-start guide
├── PROMPTS.md                   # Structured AIM + MAP + OCEAN engineering prompts
└── README.md                    # Project overview, setup instructions, and screenshots
```

---

## Local Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- A PostgreSQL database (local or free [Neon](https://neon.tech) project)

### 1. Clone the Repository

```bash
git clone https://github.com/ElderNuel/straitlearn.git
cd straitlearn
```

### 2. Configure & Run the Backend (`api/`)

```bash
cd api
npm install
cp .env.example .env
# Add your DATABASE_URL and JWT_SECRET inside api/.env (never commit .env)

npx prisma migrate dev --name init_straitlearn
npx prisma db seed
npm run start:dev
```

The API will start on `http://localhost:3000`.

### 3. Configure & Run the Frontend (`client/`)

Open a new terminal:

```bash
cd client
npm install
cp .env.example .env
# Set VITE_API_URL=http://localhost:3000 in client/.env

npm run dev
```

The web app will open on `http://localhost:5173`.

---

## Running Automated Tests

Inside `api/`:

```bash
# Run unit tests (Guided Remedial Mastery Engine & Progress Sync)
npm test

# Run end-to-end API & role-guard tests
npm run test:e2e
```

---

## Demo Accounts (Seeded)

| Role         | Email                        | Password       | Capabilities                                                                         |
| :----------- | :--------------------------- | :------------- | :----------------------------------------------------------------------------------- |
| **Student**  | `student@straitlearn.local`  | `Student@123`  | Read multilingual lessons, save offline, take quizzes, view remedial hints & stars   |
| **Educator** | `educator@straitlearn.local` | `Educator@123` | Create new courses, story lessons, local-language translations, and scenario quizzes |

---

## Screenshots

> _Add screenshots of your live deployed application below before final submission:_

- **Home & Language Picker**: `![StraitLearn Home](docs/screenshots/home.png)`
- **Story Lesson Reader (Multilingual + Offline Save)**: `![Lesson Reader](docs/screenshots/lesson-reader.png)`
- **Guided Remedial Mastery Quiz & Hints**: `![Remedial Quiz](docs/screenshots/remedial-quiz.png)`
- **Student Progress Dashboard**: `![Student Dashboard](docs/screenshots/dashboard.png)`
