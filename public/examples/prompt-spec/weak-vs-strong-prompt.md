# Weak vs. strong: the same request, two outcomes

## ❌ Weak prompt (a wish)

> add rate limiting to the api

What the agent has to guess: which API, what algorithm, what limits, what
identifies a client, what the error response looks like, whether Redis is
allowed, what "done" means. It will guess — plausibly, confidently, and often
wrong. You find out at review time, or worse, in prod.

## ✅ Strong prompt (a grounded task)

> Implement the rate limiter described in `SPEC.md`.
>
> Before writing code:
> 1. Read `SPEC.md`, `api/src/app.ts`, and `api/src/redis.ts`.
> 2. Propose a plan: files to touch, the token-bucket approach, and how you'll
>    make the Redis check atomic. **Wait for my approval.**
>
> Then implement, and after every change run `pnpm verify` (typecheck +
> lint + tests) until it passes. Add the fault test for the Redis-down case.
> Stop when every acceptance criterion in `SPEC.md` is checked.

## Why the strong version wins

- **Grounding** — it points at real files, so the agent works from your code,
  not from a plausible average of the internet.
- **A gate before code** — "propose a plan, wait for approval" catches a wrong
  approach when it costs one message, not one PR.
- **A verifiable target** — the acceptance criteria and `pnpm verify` give
  the agent (and you) an objective definition of done.
- **A stop condition** — it knows when to hand back, instead of gold-plating.

> Rule of thumb: if you can't say how you'd check the result, the agent can't
> either. Write that check down first — that's the spec.
