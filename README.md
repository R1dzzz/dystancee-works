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
- `TEAM` (name, role, year), `PROJECTS`, `JOURNEY`, `GREETINGS` — team, project cards, timeline and welcome languages.

The multilingual welcome intro plays once per browser session (tracked in `sessionStorage`). Open `/?welcome=1` to replay it.

## Backsound

The site loops `public/backsound.mp3` (exact name) when the visitor turns sound on. Only use music you made or are licensed to publish.

## News

**Studio posts** (`/news`, and the latest three on the home page): add a Markdown file in `content/news/`.
It can be created from a phone with GitHub's "Add file" button. The file name becomes the post's anchor.

```
---
title: Post title
date: 2026-12-23
category: Devlog
draft: false
image: /news/my-cover.webp   # optional, a file in public/news (1200×630)
link: /tools                  # optional button-style link
linkLabel: Open tools
---

First paragraph.

Second paragraph.
```

Suggested categories: `Announcement`, `Devlog`, `Game Update`. Posts with `draft: true` stay hidden. The body is plain text.

**Industry headlines** refresh about hourly from the feeds listed in `src/lib/feeds.ts`. Only headline, source, date and link are shown.
