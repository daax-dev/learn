# goal.md — persistent definition of done

<!--
  A goal.md is the north star for a long or multi-session agentic run. Unlike a
  chat message (which scrolls out of context) it's a file the agent re-reads
  each session, so the target survives /compact, /clear, and a new window. Keep
  it stable; update it deliberately, not casually.
-->

## Objective

Ship per-client rate limiting for the public API (see `SPEC.md`) behind a
reviewed, mergeable PR.

## Done when (exit criteria)

- [ ] Every acceptance criterion in `SPEC.md` is checked.
- [ ] `pnpm verify` is green (typecheck, lint, unit, integration, smoke).
- [ ] PR is open against `main` with a description linking `SPEC.md`.
- [ ] The automated PR reviewer has run and **all** of its comments are
      resolved (fixed, or replied-to with a justification).
- [ ] `docs/rate-limiting.md` documents the env vars and fail-open behavior.

## Constraints (hold these the whole way)

- No `git push --force`; never rewrite `main`'s history.
- No new heavyweight dependencies; use the existing `redisClient`.
- Fail **open** if Redis is down (availability > strictness here).
- Do not touch unrelated files or reformat code you didn't change.

## Out of scope

- Per-route limits, an admin UI, cross-region quota reconciliation.

## Working agreement

- Before a non-trivial change, state a one-line plan.
- After every change, run `pnpm verify`.
- When blocked or the spec is ambiguous, stop and ask — don't guess scope.
- **Stop when "Done when" is fully checked.** Do not gold-plate past it.
