# The PR-review loop (agent runbook)

A loop is only safe if it has an **exit condition**. This one drives a change to
"reviewed and clean," then stops. Pair it with `goal.md` (the definition of
done) and branch protection (so the loop can't force-push over history).

## The loop

```
        ┌──────────────────────────────────────────────┐
        │ 1. Implement against goal.md / SPEC.md        │
        │ 2. pnpm verify  ── fails? ──> fix, go to 2    │
        │ 3. Commit + push branch (NEVER --force)       │
        │ 4. Open / update PR                           │
        │ 5. Automated reviewer runs (Copilot/CodeRabbit)│
        │ 6. Read every review comment                  │
        │       ├─ valid  ── fix it, go to 2            │
        │       └─ wrong  ── reply with justification   │
        │ 7. All comments resolved AND verify green?    │
        │       ├─ no  ── go to 2                       │
        │       └─ YES ── STOP. Hand to a human to merge│
        └──────────────────────────────────────────────┘
```

## As agent instructions

> Work toward `goal.md`. After each change run `pnpm verify` until green, then
> commit and push (regular push only). Open a PR if none exists. Fetch the
> automated review comments (`gh pr view --comments`); for each, either fix it
> and re-verify, or reply explaining why it doesn't apply. Repeat until every
> comment is resolved and `verify` is green. Then stop and tell me it's ready
> for human merge — **do not merge it yourself** (`gh pr merge` is denied).

## Guardrails that make the loop safe

- **Copilot only comments**: its review is always a *Comment* — never an
  Approve/Request-changes — and does **not** count toward required approvals or
  block merge. It drives the fix loop; a human approval is still the gate.
- **Exit condition**: "all comments resolved AND verify green" — without this a
  loop can churn forever or thrash on a reviewer nitpick.
- **No self-merge**: merging is a human decision; `gh pr merge` is in
  `permissions.deny`.
- **No force-push**: branch protection + the `block-dangerous.sh` hook stop the
  loop from erasing history to "clean up."
- **Bounded**: cap iterations (e.g. 5). If it's still not clean, escalate to a
  human — a loop that won't converge is a signal, not a thing to brute-force.
