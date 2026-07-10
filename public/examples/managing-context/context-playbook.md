# Context playbook — keep the window sharp

Context is a **finite, degrading budget**. As the window fills, the model's
attention spreads thinner and recall of earlier detail drops ("context rot").
The goal is not to cram in more — it's to keep what the model sees relevant to
the task in front of it.

## The moves

| Situation | Move | Why |
| --- | --- | --- |
| Finished a task, starting an unrelated one | `/clear` | Drop stale context so the next task starts clean. |
| Long session, still on the same task, window filling | `/compact` | Summarize history, keep the thread, free up budget. |
| Curious how full the window is | `/context` | See the token budget before it bites you. |
| Big search / audit that will read many files | **subagent** | Runs in its own window; returns only the conclusion, not the file dumps. |
| Risky or exploratory change | **plan mode** | Read-only until you approve — no wasted context on a wrong path. |
| Recurring project facts | **CLAUDE.md** | Durable memory; survives compaction and new sessions. |
| Task-specific expertise | **Skill** | Loaded on demand, not pre-loaded into every session. |

## Just-in-time beats pre-loading

Don't paste the whole repo into the prompt. Point the agent at entry files and
let it open what it needs — file paths, `grep`, and `glob` are a form of memory
the agent retrieves *when relevant*. A curated 20k-token working set beats a
200k-token dump the model can't attend to.

## Anti-patterns

- **The mega-session.** Hours of unrelated work in one window → the model
  starts contradicting earlier decisions. Split the work; `/clear` between.
- **Context hoarding.** Keeping a giant file in context "just in case."
  It's noise until it's needed. Retrieve it when it is.
- **Stale memory.** A CLAUDE.md that describes a flag or file that no longer
  exists. Recalled context reflects when it was written — verify before trusting.

> A subagent is the highest-leverage context tool: it reads broadly, thinks in
> isolation, and hands you back a paragraph instead of a megabyte.
