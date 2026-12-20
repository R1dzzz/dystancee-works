# DYSTANCEE WORKS

Official website of **DYSTANCEE WORKS** — an independent game development studio (formerly Rogue Logic Creations / RLC, est. 2021).
*A Vision Beyond Imagination. — Build by Passion, Powered by Games.*

**Stack:** Next.js (App Router) · React · Tailwind CSS · Framer Motion · Lenis smooth scroll · self-hosted fonts (`@fontsource`).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel)

Import the repo on Vercel — the Next.js preset is detected automatically, no extra settings needed.

## Edit content

All copy lives in `src/data/site.ts`:

- `LAUNCH_DATE` — set an ISO date to turn **COMING SOON** into a real countdown (left `null` = "date to be announced").
- `CONTACTS` — add official email / Instagram / YouTube links (empty `href` shows "To be announced").
- `TEAM`, `PROJECTS`, `JOURNEY`, `GREETINGS` — team, project cards, timeline and welcome languages.

The multilingual welcome intro plays once for first-time visitors (stored in `localStorage`). Open `/?welcome=1` to replay it.
