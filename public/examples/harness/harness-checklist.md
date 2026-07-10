# Harness checklist

A harness is everything you wrap around the model to turn it into an agent that
gets real work done. Use this to audit your own setup — a gap here usually costs
you more than the difference between two models.

## Intent
- [ ] The task is written down as clear, testable intent (a spec, a ticket, or
      a few bullets with acceptance criteria) — not just a one-line ask.
- [ ] Non-goals / out-of-scope are stated.

## Context
- [ ] A lean `CLAUDE.md` gives the commands, conventions, and guardrails the
      agent needs every session.
- [ ] Context is curated (entry files + just-in-time retrieval), not the whole
      repo dumped in.
- [ ] There's a habit for `/clear` between tasks and `/compact` on long ones.

## Tools
- [ ] The agent can run the project's checks (build, typecheck, lint, tests).
- [ ] For UI work, it can drive a browser (e.g. Playwright MCP) and read state back.
- [ ] MCP servers are scoped to what the task needs.

## Verification (the loop)
- [ ] One command (`verify.sh`) gives a pass/fail the agent can read and iterate on.
- [ ] "Done" requires a passing check, not a claim.
- [ ] For high-stakes work, an independent reviewer (a fresh subagent or a second
      model) looks at the diff.

## Guardrails
- [ ] Dangerous actions (force-push, PR merge, secret reads) are hard-blocked via
      `permissions.deny` — no approval fatigue.
- [ ] A PreToolUse hook catches what a static list can't, with a reason the model reads.

## Goal & loop
- [ ] A `goal.md` states the definition-of-done.
- [ ] The loop has an explicit exit condition and a cap on iterations.

## Model routing
- [ ] The bulk of the work runs on a fast/cheaper model.
- [ ] A stronger model is consulted at decision points (the advisor pattern).

> If most boxes are unchecked, fix the harness before you reach for a bigger model.
