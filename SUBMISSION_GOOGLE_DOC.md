# StraitLearn — Week 6 Submission

## Project

StraitLearn is a free, friendly, low-bandwidth learning app for children in rural villages and underserved urban communities. It supports Simple English, Igbo, Hausa, Yorùbá, and Swahili.

## Live Links

- Frontend: https://straitlearn.vercel.app
- Backend: https://straitlearn.onrender.com
- Repository: https://github.com/ElderNuel/straitlearn

## Five-Minute Pitch

Hello, my name is Emmanuel Chijinkem Ukah. I built StraitLearn for children who face expensive data, unstable internet, foreign examples, and difficult wording in learning apps.

StraitLearn teaches counting, reading, phone safety, and clean water through familiar village and neighborhood stories. A child can choose Simple English, Igbo, Hausa, Yorùbá, or Swahili. The app saves lessons on the phone so learning can continue offline.

The main advanced feature is the Guided Remedial Mastery Quick Check. If a child scores below 70 percent, StraitLearn gives warm feedback and short step-by-step hints in the selected language. The child can then try again.

The platform uses React, Vite, Tailwind CSS, NestJS, TypeScript, Prisma, PostgreSQL, Neon, Render, and Vercel. It includes unit tests, e2e tests, role guards, localStorage persistence, and a pending sync queue.

## Core Features

- Subject and grade filters
- Search and bookmarks
- Five-language lesson and hint switching
- English comparison mode
- Adjustable reading size
- Offline lesson saving
- Student progress dashboard
- Teacher lesson draft room
- Below-70-percent remedial hints
- Retry flow

## Verification

- Client: `cd client && npm install && npm run build`
- Unit tests: `cd api && npm test`
- End-to-end tests: `cd api && npm run test:e2e`
- Backend build: `cd api && npm run build`
