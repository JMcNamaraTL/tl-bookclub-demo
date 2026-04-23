# HookHub — MVP Spec

## Overview

HookHub is a curated directory of open-source Claude Code hooks. Users browse and discover hooks built by the community, each sourced from a GitHub repository. MVP scope: display only — no auth, no submissions, no search.

---

## Data Model

Each hook entry has the following fields:

| Field | Type | Notes |
|---|---|---|
| `name` | string | Display name, e.g. "File Guard" |
| `category` | enum | See categories below |
| `description` | string | 1–2 sentence plain-text description |
| `repoUrl` | string | Link to the GitHub repo |
| `author` | string | GitHub username / org |
| `event` | string | Hook event(s) it targets, e.g. `PreToolUse` |

### Categories

| Category | Purpose |
|---|---|
| **Safety** | Block dangerous operations, file guards |
| **Automation** | Run scripts, format on save, trigger pipelines |
| **Observability** | Logging, session tracking, multi-agent monitoring |
| **Notification** | Slack, email, desktop alerts |
| **Validation** | Lint checks, structured output enforcement |
| **Control Flow** | Agentic loop management, structured JSON patterns |

---

## Pages

### `/` — Hook Grid (only page for MVP)

- Responsive CSS grid of hook cards — 3 columns desktop, 2 tablet, 1 mobile
- Static header: site name + one-line tagline
- No pagination (curated list is small for MVP)

**Each card displays:**
- Hook name (bold)
- Category badge (color-coded by category)
- Event type tag (e.g. `PreToolUse`, `PostToolUse`)
- Description (2-line clamp)
- Author (prefixed with `@`)
- "View on GitHub" link — opens in new tab, primary CTA per card

---

## Tech Decisions

| Concern | Decision |
|---|---|
| Framework | Next.js App Router |
| Styling | Tailwind CSS v4 |
| Data source | Static JSON file at `data/hooks.json` |
| Rendering | Server component, statically generated |
| Routing | Single route only (`app/page.tsx`) |

Hooks live in `data/hooks.json`. Adding a new hook = adding a JSON object. No CMS, database, or API routes needed for MVP.

---

## Seed Data

Initial hook entries from known open-source repos:

| Name | Event | Category | Repo |
|---|---|---|---|
| claude-code-hooks-mastery | PreToolUse / PostToolUse | Control Flow | github.com/disler/claude-code-hooks-mastery |
| claudekit file guards | PreToolUse | Safety | github.com/carlrannaberg/claudekit |
| multi-agent observability | PostToolUse | Observability | github.com/disler/claude-code-hooks-multi-agent-observability |
| claude-code-hooks collection | various | Automation | github.com/karanb192/claude-code-hooks |

---

## Design Notes

- Clean, minimal aesthetic — developer-focused audience
- Category badges: distinct but muted colors (no neon)
- Cards should feel like GitHub repo cards — familiar to target users
- "View on GitHub" is the only interactive element per card for MVP

---

## Out of Scope (MVP)

- Search / filter by category or event type
- User-submitted hooks
- Auth / accounts
- Live GitHub metadata (stars, last updated)
- Ratings or comments
- Dark / light mode toggle
