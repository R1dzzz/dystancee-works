# DYSTANCEE WORKS

Official website of **DYSTANCEE WORKS** — an independent game development studio (formerly Rogue Logic Creations / RLC, est. 2021).
*A Vision Beyond Imagination. — Build by Passion, Powered by Games.*

**Stack:** Next.js (App Router) · React · Tailwind CSS · shadcn/ui (Radix: Dialog, Tabs) · Framer Motion · Magic UI-style Marquee, BlurFade, BorderBeam · Geist font (self-hosted via `@fontsource`).

UI primitives live in `src/components/ui` and follow shadcn conventions (`components.json` is included, so `npx shadcn@latest add <component>` works).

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

The multilingual welcome intro plays once per browser session (tracked in `sessionStorage`). Open `/?welcome=1` to replay it.

## Backsound

Upload your track as `public/backsound.mp3` (exact name). Only use music you made or are licensed to publish. Without the file, the built-in ambient score plays.
