# StraitLearn — Week 6 Capstone Submission

> Ready-to-copy text for the Google Doc submission.

## 1. Submission Details

**Project:** StraitLearn — SDG 4 E-Learning Platform for Underprivileged Children
**Builder:** Emmanuel Chijinkem Ukah
**Submission type:** Solo submission
**GitHub repository:** [https://github.com/ElderNuel/straitlearn](https://github.com/ElderNuel/straitlearn)
**Live frontend:** [https://straitlearn.vercel.app](https://straitlearn.vercel.app)
**Live API:** [https://straitlearn-api.onrender.com](https://straitlearn-api.onrender.com)
**Video demo and pitch:** [https://drive.google.com/drive/folders/1vGgWTBmR3BhfenVhdfIDCTwKkO6kuKEX?usp=sharing](https://drive.google.com/drive/folders/1vGgWTBmR3BhfenVhdfIDCTwKkO6kuKEX?usp=sharing)
**Documentation:** [README.md](./README.md), [DEPLOYMENT.md](./DEPLOYMENT.md), [ARCHITECTURE.md](./ARCHITECTURE.md)

## 2. Executive Summary

StraitLearn is a free, mobile-first learning platform aligned with UN Sustainable Development Goal 4: Quality Education. It helps children in rural villages and underserved urban communities learn numeracy, literacy, digital skills, and everyday science in warm, plain language.

The platform responds to four barriers:

1. Expensive mobile data and unreliable connectivity
2. Complex academic wording
3. Examples that do not reflect everyday life
4. Teaching resources hidden behind English-only interfaces

Learners can switch between Simple English, Igbo, Hausa, Yoruba, and Swahili. The client saves lessons and progress in `localStorage`, and pending progress is synchronized with the backend when connectivity returns.

## 3. Core Functionality

- Searchable subject and grade-level catalog
- Relatable, structured lesson reader
- Adjustable reading size
- Language switching across `EN`, `IG`, `HA`, `YO`, and `SW`
- Offline lesson saving and pending-sync status
- Student registration and login
- JWT-protected student progress
- Educator lesson and quiz authoring
- Role-based access for `STUDENT`, `EDUCATOR`, and `ADMIN`
- Server-recorded quiz attempts and learner progress

## 4. Advanced Feature: Guided Remedial Mastery Engine

The Guided Remedial Mastery Engine turns an assessment from a final score into a supportive learning loop.

- The server grades answers; no score is trusted directly from the browser.
- A score of `70%` or above marks the lesson mastered.
- A lower score unlocks targeted, step-by-step hints in the learner's selected language.
- The learner can retry and improve `bestScore`.
- `QuizAttempt` and `LessonProgress` records provide an auditable mastery history.

This is an end-to-end advanced feature implemented in `MasteryEvaluator`, the quiz API, and the React quiz page.

## 5. Architecture

StraitLearn uses a decoupled monorepo:

- React 18, Vite, and Tailwind CSS on Vercel
- NestJS and TypeScript on Render
- PostgreSQL on Neon
- Prisma ORM with versioned migrations
- REST JSON with JWT authentication

The browser sends `VITE_API_URL` requests to the Render API. The API validates DTO input, applies authentication and role guards, evaluates quiz results, and queries PostgreSQL through Prisma.

For diagrams, data models, endpoints, security decisions, and deployment trade-offs, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## 6. Testing and Deployment

Unit tests cover mastery evaluation and progress behavior with mocked Prisma services. Supertest end-to-end tests exercise authentication, role boundaries, lesson creation, quiz submission, and progress synchronization.

Verification commands:

```bash
cd api && npm test
cd api && npm run test:e2e
cd api && npm run build
cd client && npm run build
```

Production hosting:

- Database: Neon PostgreSQL
- Backend: Render Web Service
- Frontend: Vercel
- Render build: `npm install && npx prisma generate && npm run build`
- Render start: `npx prisma migrate deploy && npm run start:prod`
- Vercel build: `npm run build`
- Vercel output: `dist`

The frontend rewrites SPA routes to `/index.html`, and Render CORS is restricted with `CLIENT_URL`. Neon and Render free-tier services may sleep, so first-time requests can take approximately 15–30 seconds to wake.

## 7. Demo Credentials

Demo account emails are:

- Student: `student@straitlearn.local`
- Educator: `educator@straitlearn.local`

Private passwords are supplied securely outside this document. Public accounts can instead be created from `/register`.

## 8. Screenshots

Add six screenshots showing the live deployed system:

1. Landing page and language picker
2. Subject and grade-level catalog
3. Relatable lesson reader with offline save
4. Quiz and guided remedial hints
5. Student progress dashboard
6. Educator lesson studio

## 9. Week 6 Rubric Alignment

| Area                               | Weight | StraitLearn evidence                                                                               |
| ---------------------------------- | -----: | -------------------------------------------------------------------------------------------------- |
| Presentation and Documentation     |    50% | Live demo, clear README, architecture and deployment guides, screenshots, and this Google Doc      |
| Core Functionality                 |    25% | Catalog, authentication, lesson reading, offline sync, quizzes, progress, and educator routes      |
| UI/UX                              |    10% | Mobile-first responsive interface, low-bandwidth assets, plain language, and multilingual controls |
| Code Quality and Git Collaboration |     5% | Modular NestJS/React structure, typed Prisma models, and clean commit history                      |
| Testing and Deployment             |     5% | Jest unit tests, Supertest e2e tests, Neon/Render/Vercel deployment                                |
| Advanced Feature                   |     5% | Server-side 70% Guided Remedial Mastery Engine                                                     |

## 10. Solo Contribution Log

Emmanuel Chijinkem Ukah:

- Defined the SDG 4 product problem and system architecture
- Implemented the React/Vite/Tailwind frontend
- Implemented the NestJS API and Prisma database schema
- Implemented JWT authentication and role-based route protection
- Built multilingual lesson and hint support
- Built `localStorage` offline storage and progress reconciliation
- Implemented the Guided Remedial Mastery Engine
- Added Jest and Supertest coverage
- Configured Neon, Render, and Vercel deployment
- Prepared the README, deployment guide, diagrams, and presentation
