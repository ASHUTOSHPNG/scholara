# Setup — database (Phase 2) & auth (Phase 3)

## 1. Get a Postgres database

**Option A — Neon (recommended, free, works great with Vercel deploys)**
1. Go to https://neon.tech, sign up, create a project.
2. Copy the connection string it gives you (starts with `postgresql://`).

**Option B — local Postgres via Docker**
```bash
docker run --name scholar-db -e POSTGRES_PASSWORD=dev -e POSTGRES_DB=scholar -p 5432:5432 -d postgres
```
Connection string: `postgresql://postgres:dev@localhost:5432/scholar?schema=public`

## 2. Configure the environment
```bash
cp .env.example .env
# then edit .env and paste your real connection string into DATABASE_URL
```
`.env` is already in `.gitignore` — never commit real credentials.

## 3. Install dependencies and generate the Prisma client
```bash
npm install
npm run db:generate
```
`db:generate` reads `prisma/schema.prisma` and writes the typed client to `src/generated/prisma/`. It's a separate step from `npm install` on purpose — bundling it into a `postinstall` hook means `npm install` itself hard-fails the moment Prisma's binary host is unreachable (flaky wifi, some CI/corporate networks), which is a worse failure mode than just remembering this one extra command. Re-run it any time you change `schema.prisma`.

## 4. Create the tables
For a fresh dev database:
```bash
npm run db:push
```
This is the fast path for prototyping (no migration history). Once the schema stabilizes, switch to real migrations:
```bash
npm run db:migrate -- --name init
```
`db:migrate` creates a `prisma/migrations/` folder you should commit — that's what keeps prod schema changes reproducible and reviewable, and it's what you'd run in CI/Vercel before each deploy.

## 5. Seed demo data
```bash
npm run db:seed
```
This inserts the same six questions/answers from the original static site (plus their authors and vote counts) so the app looks populated for a demo instead of empty.

## 6. Run it
```bash
npm run dev
```
Open `http://localhost:3000` — the question list now comes from Postgres. Voting, posting a question, and posting an answer all persist for real; refresh the page and they're still there.

## Inspecting the data
```bash
npm run db:studio
```
Opens Prisma Studio (a GUI for browsing/editing rows) at `http://localhost:5555`.

## Phase 3 — authentication

This project uses [Auth.js v5](https://authjs.dev) (`next-auth@beta`) with a Credentials provider (email + password, hashed with bcrypt) and JWT sessions — no separate `Account`/`Session` tables needed, since we're not using OAuth.

**1. Generate a session secret:**
```bash
npx auth secret
```
This writes `AUTH_SECRET` straight into your `.env`. (Manual alternative: `openssl rand -base64 33`, paste it in yourself.)

**2. Log in with the seeded demo account** (created by `npm run db:seed`):
```
email:    demo@scholar.dev
password: scholar-demo
```
The other seeded users (Prof. Maya R., Dr. Lena K., etc.) are historical question/answer authors only — they have no password set and can't log in. That's intentional; they exist so the demo data has realistic attribution.

**3. Or just sign up** — the "Sign Up" tab in the login modal creates a real account against your database.

Every vote, question, and answer is now attributed to whoever's actually signed in — the old hardcoded "guest" user from Phase 2 is gone. Voting, asking, and answering all now require being signed in; clicking any of them while logged out opens the sign-in modal instead of silently failing.

## Deploying (Vercel + Neon)
1. Push this repo to GitHub (see the root README for git setup).
2. Import the repo in Vercel.
3. In the Vercel project's environment variables, add `DATABASE_URL` (your Neon connection string) and `AUTH_SECRET` (generate a separate one for production — don't reuse your local dev secret).
4. Before each deploy, Vercel needs the schema applied — either run `npx prisma migrate deploy` yourself against the prod DB once, or add it as a build step. For a hackathon, running `db:push` once against the Neon database from your machine before you demo is simplest.
5. Run `npm run db:seed` once against the production `DATABASE_URL` if you want the demo data live too (`DATABASE_URL="<prod-url>" npm run db:seed`).

