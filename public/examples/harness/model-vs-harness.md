# Same model, two harnesses

The model is identical in both columns below. The difference in outcome comes
entirely from the harness around it.

## Task
"Add per-client rate limiting to the API."

## Weak harness
- Prompt: "add rate limiting to the api."
- No spec, no acceptance criteria.
- Whole repo pasted into context.
- No tests to run; "done" = the code looks plausible.
- Full permissions; the agent can push and merge.
- No goal file; the session runs until it drifts.

**Outcome:** plausible code that may throttle the wrong thing, no way to know
until review or production. You are the verification loop.

## Strong harness
- Spec with acceptance criteria (`SPEC.md`) approved before coding.
- `CLAUDE.md` gives the commands and conventions; context stays curated.
- `verify.sh` (typecheck → lint → tests) runs after every change; a Redis-down
  fault test is required.
- `permissions.deny` blocks force-push and PR merge; safe reads auto-approved.
- `goal.md` defines "done"; the loop stops when acceptance criteria pass and the
  review is clean.

**Outcome:** the agent iterates to green against the criteria and hands back a
reviewed, mergeable change. Same model — very different result.

---

The lesson isn't "models don't matter." It's that the harness is the lever you
control, it usually matters more, and a bigger model won't fix a harness with
these gaps. Co-designing a capable model *with* a strong harness is where the
best results come from.
