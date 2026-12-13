# StraitLearn — Free-Tier Deployment Guide (Neon + Render + Vercel)

This guide documents the step-by-step production deployment workflow for **StraitLearn** using zero-cost free tiers across **Neon** (PostgreSQL database), **Render** (NestJS backend API), and **Vercel** (React + Vite frontend SPA), along with issues resolved and free-tier cold-start handling.

---

## 1. Architecture & Hosting Summary

| Layer | Service | Root Directory | Public Role |
| :--- | :--- | :--- | :--- |
| **Database** | Neon Serverless PostgreSQL (Free Tier) | N/A | Stores `User`, `Course`, `Lesson`, `QuizQuestion`, `QuizAttempt`, and `LessonProgress` without 30-day DB expiry |
| **Backend API** | Render Web Service (Free Tier) | `api/` | Serves REST JSON endpoints (`auth`, `courses`, `lessons`, `quizzes`, `progress`) |
| **Frontend SPA** | Vercel (Hobby Free Tier) | `client/` | Serves lightweight React + Vite + Tailwind app with `localStorage` offline support |

---

## 2. Step 1 — Provision PostgreSQL Database on Neon

1. Sign in to [Neon](https://neon.tech) and create a new project named **`straitlearn`**.
2. Select the closest region and copy the pooled **PostgreSQL Connection String** (`DATABASE_URL`), ensuring `?sslmode=require` is included.
3. Keep `DATABASE_URL` secret—never commit `.env` files to GitHub.

---

## 3. Step 2 — Deploy NestJS Backend (`api/`) on Render

1. Push your `straitlearn` repository to GitHub with `api/prisma/schema.prisma`, `api/prisma/migrations/`, and `api/prisma/seed.ts` committed.
2. In [Render](https://render.com), click **New + → Web Service** and connect your `straitlearn` GitHub repository.
3. Configure the service settings:
   * **Name:** `straitlearn-api`
   * **Root Directory:** `api`
   * **Runtime:** `Node`
   * **Instance Type:** `Free`
   * **Build Command:**
     ```bash
     npm install && npx prisma generate && npm run build
     ```
   * **Start Command:**
     ```bash
     npx prisma migrate deploy && node dist/main.js
     ```
4. Add the following **Environment Variables** in Render:
   * `DATABASE_URL` = `<your-neon-postgresql-connection-string>`
   * `JWT_SECRET` = `<strong-random-32+-char-secret>`
   * `CLIENT_URL` = `https://<your-vercel-domain>.vercel.app` (update once Vercel is deployed)
   * `NODE_ENV` = `production`
5. Click **Create Web Service** and wait for the deploy logs to confirm Prisma migrations applied and NestJS started cleanly.
6. *(Optional Initial Seed)* If you want sample multilingual lessons populated in Neon right away, run once locally against Neon or via Render Shell:
   ```bash
   npx prisma db seed
   ```

---

## 4. Step 3 — Deploy React + Vite SPA (`client/`) on Vercel

1. Confirm `client/vercel.json` exists in your repository so React Router deep links rewrite cleanly to `/index.html`:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
2. In [Vercel](https://vercel.com), click **Add New → Project** and import your `straitlearn` GitHub repository.
3. Configure the build settings:
   * **Framework Preset:** `Vite`
   * **Root Directory:** `client`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Add the **Environment Variable**:
   * `VITE_API_URL` = `https://<your-render-service>.onrender.com` (no trailing slash)
5. Click **Deploy**, copy your live Vercel URL, and update `CLIENT_URL` in Render's environment variables so CORS allows requests from your deployed frontend.

---

## 5. Production Issues & Edge Cases Solved

1. **Prisma Client Missing on Render Build (`Cannot find module '.prisma/client'`)**:
   * *Cause:* Generated Prisma Client is excluded from Git (`node_modules/`).
   * *Fix:* Explicitly included `npx prisma generate` inside Render's Build Command before `npm run build`.
2. **Safe Production Migrations (`migrate dev` vs `migrate deploy`)**:
   * *Cause:* `prisma migrate dev` is interactive and can reset production data.
   * *Fix:* Configured Render's Start Command to run `npx prisma migrate deploy && node dist/main.js`, safely applying committed SQL migrations in order.
3. **Browser `404` on Page Refresh in React Router**:
   * *Cause:* Direct navigation or refresh on routes like `/lessons/1` or `/dashboard` looks for a static file on the host.
   * *Fix:* Added `client/vercel.json` SPA rewrite rule routing all paths to `/index.html`.
4. **CORS Blocked Requests Between Vercel & Render**:
   * *Cause:* Default NestJS CORS configuration rejected cross-origin requests from the Vercel domain.
   * *Fix:* Enabled `app.enableCors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true })` in `api/src/main.ts`.
5. **Free-Tier Cold Starts & Intermittent Rural/Urban Connectivity**:
   * *Cause:* Neon scales compute to zero after 5 minutes of inactivity and Render Free Web Services sleep after 15 minutes idle, causing a 15–30 second wake-up delay on the first request.
   * *Fix:* Cached downloaded lessons and quizzes in `localStorage` (`straitlearn_offline_lessons`), queued offline completions in `straitlearn_pending_sync`, and displayed a plain-language message (*"Waking up your classroom... please wait a few seconds"*) when waking the API.

---

## 6. Post-Deployment Verification Checklist

- [ ] `GET https://<your-api>.onrender.com/courses` returns JSON course data (`200 OK`).
- [ ] Opening `https://<your-app>.vercel.app` loads the StraitLearn landing page and switching languages (`EN` / `IG` / `HA` / `YO` / `SW`) works without page reload errors.
- [ ] Refreshing the browser on `/catalog` or `/dashboard` loads the page without a `404`.
- [ ] Logging in as a Student, completing a quiz below `70%` unlocks Guided Remedial Hints, and scoring `>= 70%` marks the lesson mastered.
- [ ] Saving a lesson offline persists across browser refresh in `localStorage` and syncs when online.
- [ ] Live deployed URLs and screenshots are updated in `README.md` and the Week 6 Google Doc submission.