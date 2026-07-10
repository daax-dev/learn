# CLAUDE.md — project memory

<!--
  This file is loaded into context at the start of every Claude Code session.
  Keep it lean and high-signal: conventions, commands, and guardrails the agent
  needs *every* time. Detail that's only needed sometimes belongs in a Skill or
  a doc the agent can open on demand — don't pre-load the whole handbook.
-->

## What this is

`api/` — a Node 22 + Express 5 REST service backed by Postgres and Redis.
Frontend lives in `web/` (Vite + React + shadcn). Monorepo managed with pnpm.

## Commands (use these — do not invent your own)

- Install: `pnpm install`
- Dev: `pnpm dev` (api on :4000, web on :5173)
- Verify a change (run after every edit): `pnpm verify`
  → typecheck → eslint → vitest → playwright smoke
- One test file: `pnpm vitest run path/to/file.test.ts`

## Conventions

- TypeScript strict; no `any` without a `// why:` comment.
- Validate all input at system boundaries (route handlers, external calls).
- Errors: throw `AppError(code, message)`; never leak stack traces to clients.
- DB access only through `src/db/*` repositories — no inline SQL in handlers.
- Match the style of the file you're editing; don't reformat unrelated lines.

## Guardrails

- Never commit secrets or `.env`. Never `git push --force`.
- Don't add dependencies without noting why in the PR description.
- If a task is ambiguous, propose a short plan and wait — don't guess scope.

## Where things live

- Route handlers: `api/src/routes/`
- Middleware: `api/src/middleware/`
- Specs & design notes: `docs/`
- Long-form / task-specific guidance: `.claude/skills/` (loaded on demand)
