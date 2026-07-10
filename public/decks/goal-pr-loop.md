# A Good goal.md & the PR Loop

### A durable target, and a loop that drives to done

---

## Why goal.md

A chat message scrolls out of context. A **file** doesn't.

`goal.md` is the durable **definition of done** — the agent re-reads it every
session, so the target survives `/compact`, `/clear`, and a new window.

Same idea as `/goal` in Claude Code: state the objective once, keep it in view.

---

## What goes in goal.md

```markdown
## Objective
Ship per-client rate limiting behind a reviewed, mergeable PR.

## Done when
- [ ] Every acceptance criterion in SPEC.md is checked.
- [ ] `pnpm verify` is green.
- [ ] PR open; all reviewer comments resolved.

## Constraints        ## Out of scope
- No force-push.      - Per-route limits, admin UI.
```

**Objective · Done-when · Constraints · Out-of-scope.**

---

## The done-when is the exit condition

The single most important line. Without it a long run never terminates — it
gold-plates, or thrashes, or drifts.

> Stop when "Done when" is fully checked. Do not gold-plate past it.

An agent loop without an exit condition is a bug, not a feature.

---

## The PR-review loop

```
implement → verify → push → open/refresh PR
   → reviewer runs (Copilot) → read every comment
      ├ valid → fix → verify → push
      └ wrong → reply with justification
   → all comments resolved AND verify green?
      ├ no  → loop
      └ YES → STOP, hand to a human to merge
```

>>>

## A concrete `/loop` runbook

Run `/loop 15m` after the goal is set. Each **tick** moves the PR toward a clean,
human-merged state — and doesn't stop until it's there.

- **No open PR yet** → verify green locally (lint · tsc · test · build, plus E2E
  on the Docker stack), do one harsh pre-mortem review, fix what it finds, open the PR.
- **PR open** → make sure Copilot reviews it, read the verdict, act, repeat.

<small>On GitHub Enterprise, REST can be SSO-gated (401) — drive it with `gh`
(`gh pr create`, GraphQL for edits, `gh pr checks`).</small>

>>>

## The hard rules

- **Never force-push.** Never push to a branch that has an open PR.
- To change code under an open PR: **close it, push to the same branch, open a new PR.**
- One branch for the whole feature; **a new PR each review round.**
- **Never weaken a test** — fix every failure, even pre-existing ones.
- **Never explain away a Copilot comment** — fix it, or refute it with evidence in `.logs/`.
- **Never self-merge.** The human merges.

>>>

## Reading Copilot's verdict

Request it if it doesn't fire: `gh pr edit <pr> --add-reviewer @copilot`.

- **"No comments"** → done. Leave the PR open and green for the human.
- **Has comments** → close the PR, fix all on the same branch, open a new PR, re-request.
- **Review errored** → close the PR, open a fresh one on the same branch, force the review again.

Log every decision to `.logs/*.jsonl`. Exit only on a clean, human-merged PR.

---

## Copilot as an automatic reviewer

GitHub Copilot can review pull requests:

- **Manually** — request a review from Copilot in the PR's Reviewers panel.
- **Automatically** — a branch **ruleset** rule, *"Automatically request Copilot
  code review"*, with **"Review new pushes"** on so it re-reviews every commit —
  that's what powers the loop.

> ⚠️ Copilot only leaves a **Comment** review — it never Approves or Requests
> changes, and it **doesn't count toward required approvals or block merge.**
> It *informs* the loop; a human (or branch rule) is still the merge gate.

---

## Wiring the agent into the loop

The agent reads and acts on review comments via the `gh` CLI:

```bash
gh pr view --comments        # read the reviewer's findings
# ...fix each, re-run verify, push...
gh pr view --json reviewDecision   # is it clean yet?
```

In CI, `claude-code-action` can run the same read-fix-push loop headless on a
PR event. The exit condition still governs: clean review + green verify.

---

## Guardrails make the loop safe

A loop with write access to a branch is dangerous without rails:

- **No self-merge** — `gh pr merge` is denied; a human merges.
- **No force-push** — branch protection + the PreToolUse hook (Module 04).
- **Require review** — the branch won't merge until the review resolves.
- **Bounded** — cap iterations; if it won't converge, escalate.

---

## Anti-patterns

- **No exit criteria** — the loop churns forever.
- **Ignoring the reviewer** — comments "resolved" without a fix or a reason.
- **Force-push to "clean up"** — history erased, review context lost.
- **Self-merge** — the agent closes its own loop with no human gate.

---

## Takeaways

1. `goal.md` = durable definition-of-done; survives across sessions.
2. Always define the **done-when** exit condition.
3. Loop: PR → Copilot review → fix → push → re-review → clean → **stop**.
4. Auto-request Copilot review via a repository ruleset.
5. Protect the branch: no force-push, no self-merge, require review.

*Next: the harness that ties all of this together →*
