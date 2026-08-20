# Scholar

Academic Q&A platform — post questions, tag subjects, upvote answers, build reputation.

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **PostgreSQL + Prisma 7** (driver-adapter runtime, no native engine binary needed)
- **Auth.js v5** (credentials auth, bcrypt-hashed passwords)
- **TypeScript**, custom CSS (no framework)

## Setup

See [`SETUP.md`](./SETUP.md) for database and auth configuration.

Quick start once `.env` is configured:

```bash
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run db:generate` | Regenerate the Prisma client after a schema change |
| `npm run db:push` | Apply the schema to the database (dev) |
| `npm run db:migrate` | Create a versioned migration |
| `npm run db:seed` | Seed demo questions/answers + a demo login |
| `npm run db:seed-more` | Add a second batch of questions (safe to re-run, skips duplicates) |
| `npm run db:studio` | Open Prisma Studio |
