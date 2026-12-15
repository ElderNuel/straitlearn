# StraitLearn Deployment Guide

This guide covers production deployment with Neon PostgreSQL, a Render NestJS Web Service, and a Vercel React SPA.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the system design and API contract.

## 1. Neon PostgreSQL

1. Sign in to Neon and create a project.
2. Choose a region close to the expected users.
3. Copy the PostgreSQL connection string for the application branch.
4. Keep the value outside source control and use it as `DATABASE_URL`.
5. Use a Neon connection string that is visible to the Render service as `DATABASE_URL`.

Neon free-tier compute may scale to zero after inactivity. The first database request may be slower while compute restarts.

## 2. Render Backend

1. Push the repository to GitHub.
2. In Render, select **New → Web Service** and connect the repository.
3. Configure:
   - Name: `straitlearn-api`
   - Root Directory: `api`
   - Runtime: `Node`
   - Instance Type: `Free`
   - Build Command: `npm install --include=dev && npx prisma generate && npm run build`
   - Start Command: `npx prisma migrate deploy && npm run start:prod`
4. Add environment variables:
   - `DATABASE_URL`: the Neon PostgreSQL connection string
   - `JWT_SECRET`: a strong random production secret
   - `CLIENT_URL`: the exact Vercel frontend origin
   - `NODE_ENV`: `production`
5. Deploy and inspect Render logs until migrations finish and NestJS starts.

Do not run `npx prisma migrate dev` in production. It is interactive and can reset development data. Use `npx prisma migrate deploy` for committed migrations.

Optional seed:

```bash
cd api
npx prisma db seed
```

Set private `DEMO_STUDENT_PASSWORD` and `DEMO_EDUCATOR_PASSWORD` values before seeding. Do not publish these values or add them to deployment logs.

## 3. Vercel Frontend

1. In Vercel, choose **Add New → Project** and import the repository.
2. Configure:
   - Framework Preset: `Vite`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. Set `VITE_API_URL` to the deployed Render origin, for example [https://your-service.onrender.com](https://your-service.onrender.com), without a trailing slash.
4. Deploy.
5. Confirm [client/vercel.json](./client/vercel.json) rewrites all SPA routes to `/index.html`.
6. Open the exact Vercel domain shown under **Domains**: [https://straitlearn.vercel.app](https://straitlearn.vercel.app). The misspelled host `strailearn.vercel.app` is not the project domain.

After Vercel is deployed, set Render's `CLIENT_URL` to the exact Vercel origin and redeploy or restart the API. `api/src/main.ts` enables CORS using `CLIENT_URL`, then `FRONTEND_URL`, with localhost as the development fallback.

## Nigeria and Other Regional Network Issues

If a browser or hosting dashboard requires a VPN even though DNS resolution works, classify the failure by checking a direct HTTPS request:

```bash
curl.exe -I https://straitlearn.vercel.app/
curl.exe -I https://straitlearn-api.onrender.com/courses
```

Connection reset or timeout from only one Nigerian network, while the site works with VPN or mobile data, normally indicates ISP routing, DNS filtering, or a carrier firewall issue. It is not evidence that the React build or Render start command is invalid.

Permanent options:

1. Use a provider with a region closer to Nigeria, such as Frankfurt or Amsterdam, and configure the frontend with that API origin.
2. Put an accessible custom domain in front of the API and enable an HTTPS reverse proxy/CDN such as Cloudflare. Validate the provider custom domain first, then proxy and test it over the affected Nigerian network.
3. If Vercel itself remains unreachable, move the frontend or add a second edge deployment through a CDN/provider that is reachable from the affected ISP.
4. Keep DNS and TLS records simple; do not add an A record with a guessed IP or use multiple conflicting proxy configurations.

Before changing hosting, test from another ISP or mobile data and verify:

- `DATABASE_URL` is set on Render.
- `JWT_SECRET` is set on Render.
- `CLIENT_URL=https://straitlearn.vercel.app` is set on Render.
- `VITE_API_URL=https://straitlearn-api.onrender.com` is set on Vercel for Production and Preview environments.
- Both services have been redeployed after environment-variable changes.

## 4. CORS Configuration

The allowed origin must match the deployed frontend exactly, including `https://` and the domain, but normally not a trailing slash.

- Local frontend: `http://localhost:5173`
- Production frontend: `https://<your-vercel-project>.vercel.app`
- API variable: `CLIENT_URL`

Update both Vercel and Render after changing a custom domain.

## 5. Cold Starts

Render Free Web Services can sleep after approximately 15 minutes of inactivity. Neon compute can also suspend while idle. The first request may take roughly 15–30 seconds while the API and database wake.

StraitLearn reduces the impact:

- Lessons and language preferences remain available in `localStorage`.
- Offline progress is queued for later synchronization.
- The UI shows plain-language waiting feedback.
- The API returns to normal speed after the free-tier services become active.

Users should keep the app open and wait for the first request to finish. If a request fails during startup, retry once after the API reports a healthy response.

## 6. Verification Checklist

- [ ] `GET https://<your-api>.onrender.com/courses` returns course JSON.
- [ ] The Vercel landing page loads.
- [ ] Login and registration reach the Render API.
- [ ] Refreshing `/catalog`, `/dashboard`, `/lesson/:id`, or `/quiz/:id` returns the React app instead of a Vercel `404`.
- [ ] A quiz below `70%` unlocks targeted hints.
- [ ] A quiz at or above `70%` marks the lesson mastered.
- [ ] Educator routes reject unauthenticated and student users.
- [ ] Offline saving and pending sync work across a browser refresh.
- [ ] The live frontend and API URLs are recorded in `README.md`.

## 7. Troubleshooting

| Symptom                            | Likely cause                                       | Fix                                                                                  |
| ---------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Browser CORS error                 | Render `CLIENT_URL` does not match Vercel          | Set the exact frontend origin and restart the API                                    |
| Prisma module missing              | Prisma Client was not generated                    | Ensure the Render build includes `npx prisma generate`                               |
| Database migration failure         | Wrong production migration command or connection   | Use `npx prisma migrate deploy` with the Neon connection string                      |
| JWT verification failure           | Different signing secrets across deployments       | Set the same production `JWT_SECRET` on the environment issuing and verifying tokens |
| Deep-link refresh returns `404`    | SPA rewrite is missing                             | Keep `client/vercel.json` and redeploy the frontend                                  |
| Validation is ignored              | Global validation pipe is missing or misconfigured | Verify `app.useGlobalPipes` runs during Nest bootstrap                               |
| Render request is slow             | Free-service cold start                            | Retry after the service wakes; retain cached lessons while offline                   |
| Neon query fails after a migration | Pooled or direct URL mismatch                      | Use the provider's direct URL for migrations and pooled URL for application traffic  |
