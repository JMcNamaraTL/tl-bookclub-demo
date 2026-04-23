# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md
@memory/spec/CLAUDE.md
@memory/frontend/CLAUDE.md

## Commands

```bash
npm run dev# start dev server on localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint (flat config, Next.js + TypeScript rules)
```

No test runner is configured.

## Architecture

**Next.js 16.2.4** app using the App Router. All routes live under `app/`. The root layout (`app/layout.tsx`) loads the Geist font via `next/font/google` and wraps every page.

**Stack:**
- React 19, TypeScript 5 (strict mode, `bundler` module resolution)
- Tailwind CSS v4 — configured via `@tailwindcss/postcss` in `postcss.config.mjs`; theme variables are defined inline in `app/globals.css` using `@theme`
- Path alias: `@/*` resolves to the project root

**No backend yet** — no database, ORM, API routes, or auth.
