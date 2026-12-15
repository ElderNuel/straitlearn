# StraitLearn

StraitLearn is a mobile-first, low-bandwidth learning platform for underprivileged children in rural villages and underserved urban communities. It aligns with UN Sustainable Development Goal 4: Quality Education (targets 4.1 and 4.6).

## Live Submission Links

- [Frontend](https://straitlearn.vercel.app)
- [Backend API](https://straitlearn-api.onrender.com)
- [GitHub repository](https://github.com/ElderNuel/straitlearn)
- [Video pitch and demo](https://drive.google.com/drive/folders/1vGgWTBmR3BhfenVhdfIDCTwKkO6kuKEX?usp=sharing)

Full system design: [ARCHITECTURE.md](./ARCHITECTURE.md).
Production setup: [DEPLOYMENT.md](./DEPLOYMENT.md).

## Problem and Solution

Learners face expensive data, unstable connectivity, difficult academic wording, and examples disconnected from daily life. StraitLearn uses short, plain-language lessons, familiar village and neighborhood stories, a lightweight UI, and five-language support:

- `EN` - Simple English
- `IG` - Igbo
- `HA` - Hausa
- `YO` - Yoruba
- `SW` - Swahili

The client stores downloaded lessons, bookmarks, language preference, progress, and a pending-sync queue with `localStorage`. When connectivity returns, queued work is reconciled through `POST /progress/sync`.

## Features

- Four foundational tracks: Numeracy, Literacy, Digital Skills, and Everyday Science
- Searchable, filterable course catalog
- Distraction-free story lesson reader with adjustable reading size
- Multilingual lessons and remedial hints
- Offline lesson saving and pending-progress sync
- `STUDENT`, `EDUCATOR`, and `ADMIN` role-based access
- Educator lesson and quiz authoring
- Student progress dashboard

## Guided Remedial Mastery Engine

The advanced feature is evaluated by the server through `MasteryEvaluator`.

- A score of `70%` or above marks a lesson mastered and updates `LessonProgress`.
- A score below `70%` keeps the lesson in practice mode and returns targeted plain-language hints in the active language.
- Quiz attempts and progress are recorded as audit data.
- The quiz UI invites the learner to retry instead of presenting a discouraging failure state.

## Technology Stack

| Layer      | Technology                     | Responsibility                                            |
| ---------- | ------------------------------ | --------------------------------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS   | Responsive SPA and `localStorage` offline support         |
| Backend    | NestJS, TypeScript             | REST API, validation, JWT authentication, and role guards |
| Database   | PostgreSQL on Neon, Prisma ORM | Typed data access and versioned migrations                |
| Testing    | Jest, Supertest                | Unit and HTTP end-to-end coverage                         |
| Deployment | Vercel, Render, Neon           | Public frontend, API, and database                        |

## Local Setup

### Requirements

- Node.js 18 or newer
- npm
- PostgreSQL, or a free Neon database

### Backend

```bash
cd api
npm install
cp .env.example .env
# Set DATABASE_URL and JWT_SECRET in api/.env.
# Set DEMO_STUDENT_PASSWORD and DEMO_EDUCATOR_PASSWORD only if you want to seed demo accounts.
npx prisma migrate dev --name init_straitlearn
npx prisma db seed
npm run start:dev
```

The API runs at `http://localhost:3000`.

### Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL=http://localhost:3000` in `client/.env`. The app runs at `http://localhost:5173`.

Never commit `.env` files or secret values.

## Test and Build Commands

Run unit tests:

```bash
cd api
npm test
```

Run end-to-end tests:

```bash
cd api
npm run test:e2e
```

Run production builds:

```bash
cd api
npm run build

cd ../client
npm run build
```

## Demo Accounts

The seed creates these role-based demo identities:

| Role     | Email                        | Password                                            |
| -------- | ---------------------------- | --------------------------------------------------- |
| Student  | `student@straitlearn.local`  | Private demo password supplied by the project owner |
| Educator | `educator@straitlearn.local` | Private demo password supplied by the project owner |

No passwords are stored in this README or in source code. You may also create a public account through `/register` for demonstration.

## API Routes

- `POST /auth/register`
- `POST /auth/login`
- `GET /courses`
- `POST /courses`
- `GET /courses/:id/lessons`
- `GET /lessons/:id`
- `POST /lessons`
- `POST /quizzes/lessons/:lessonId/submit`
- `GET /progress/me`
- `POST /progress/sync`

## Screenshots

1. Landing page and language picker: `docs/screenshots/landing.png`
2. Subject catalog: `docs/screenshots/catalog.png`
3. Lesson reader and offline save: `docs/screenshots/lesson-reader.png`
4. Quiz and remedial hints: `docs/screenshots/remedial-quiz.png`
5. Student progress dashboard: `docs/screenshots/dashboard.png`
6. Educator lesson studio: `docs/screenshots/educator.png`

## Solo Contribution

Emmanuel Chijinkem Ukah designed and implemented the architecture, backend, frontend, offline sync, testing, documentation, and deployment.
