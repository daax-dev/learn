# Managing Context

### Context is a budget, not a bucket

---

## The finite window

Everything the model reasons over — your prompt, files, tool output, history —
shares **one finite context window**.

It is a resource you *spend*, and it degrades as it fills.

---

## Context rot

As the window fills, recall and reasoning **degrade** — the model attends less
reliably to any single fact. More tokens ≠ more understanding.

> Anthropic frames context as a resource with *diminishing marginal returns*:
> the goal is the **smallest set of high-signal tokens** that maximizes the
> odds of the outcome you want.

Curate what the model sees. Don't dump.

---

## CLAUDE.md — durable memory

The facts the agent needs *every* session, in a file it reads on startup:

```markdown
## Commands
- Verify a change: `pnpm verify`   # typecheck → lint → test
## Conventions
- Validate input at boundaries. No inline SQL in handlers.
## Guardrails
- Never commit secrets. Never `git push --force`.
```

Lean and high-signal. Detail that's only *sometimes* needed → a Skill, not here.

---

## The session controls

| When | Command | Effect |
| --- | --- | --- |
| Switching to an unrelated task | `/clear` | Reset the window — clean slate |
| Long session, same task, filling up | `/compact` | Summarize history, keep the thread |
| Curious how full it is | `/context` | See the token budget before it bites |
| Risky / exploratory change | plan mode | Read-only until you approve |

---

## Subagents isolate context

The highest-leverage move: a subagent runs in its **own** window.

- It reads broadly — many files, long output.
- It thinks in isolation.
- It returns **only the conclusion** — a paragraph, not a megabyte.

Your main window stays sharp; the search cost is paid elsewhere.

---

## Just-in-time beats pre-loading

Don't paste the whole repo. Point the agent at entry files and let it retrieve
what it needs with `grep`, `glob`, and `read`.

> File paths *are* memory — the agent pulls the file in **when it's relevant**,
> not speculatively up front.

A curated 20k-token working set beats a 200k-token dump it can't attend to.

---

## Anti-patterns

- **The mega-session** — hours of unrelated work; the model contradicts its
  own earlier decisions. Split it; `/clear` between tasks.
- **Context hoarding** — a giant file kept "just in case." Noise until needed.
- **Stale memory** — a CLAUDE.md naming a flag that no longer exists. Recalled
  context reflects *when it was written* — verify before trusting.

---

## The compaction cliff

Let a session run to the edge and auto-compaction fires mid-thought — you lose
control of *what* gets summarized.

Compact **deliberately** at a natural break. Better: finish the task, `/clear`,
start the next one fresh with the spec and CLAUDE.md doing the reminding.

---

## Takeaways

1. Context is finite and **degrades** as it fills — curate, don't cram.
2. `CLAUDE.md` = durable, high-signal project memory.
3. `/clear` between tasks; `/compact` deliberately; watch `/context`.
4. Subagents isolate context — read broadly, return the conclusion.
5. Retrieve just-in-time; don't pre-load the repo.

*Next: give the agent a way to verify its own work →*
