# Start With a Spec

### Not a prompt — a target the agent can be measured against

---

## The one-liner trap

> "add rate limiting to the api"

The agent now has to **guess**: which API, which algorithm, what limits,
what identifies a client, what the error looks like, what "done" means.

It will guess — plausibly, confidently, and often wrong.
You find out at review time. Or in production.

---

## A prompt is a wish. A spec is a contract.

A spec says what *done* means precisely enough that **both you and the agent**
can check the result against it.

It converts an ambiguous request into **acceptance criteria** — the same
criteria you'll use to review the PR.

> If you can't say how you'd check the result, the agent can't either.

---

## Don't fixate on the word

"Spec", "PRD", "RFC", a ticket, five bullets in the prompt — **the label and the
length don't matter.**

What matters is **clear, well-defined, testable intent**:

- **Clear** — one reading, not five.
- **Well-defined** — the edges and constraints are pinned down.
- **Testable** — you can state how you'd check it's done.

Right-size it to the task: a one-liner for a rename, a page for a subsystem.
The point is the clarity, not the ceremony.

---

## What clear intent contains

- **Objective** — one sentence: what and why.
- **Context** — the files, stack, and constraints it plugs into.
- **Requirements** — numbered, testable (R1, R2 …).
- **Acceptance criteria** — a checklist you can literally run.
- **Constraints** — perf budgets, "no new deps," style.
- **Out of scope** — the non-goals. This is where scope-creep dies.

>>>

## Acceptance criteria are the payload

```markdown
## Acceptance criteria
- [ ] A client under the limit is never throttled.
- [ ] The 101st request in 60s returns 429 with a positive Retry-After.
- [ ] With Redis down, requests still succeed (fail open) + WARN logged.
- [ ] `npm run verify` passes: typecheck, lint, unit + integration.
```

Each box is a thing the agent — and you — can objectively verify.

Kiro's **EARS** phrasing makes them unambiguous:
*WHEN a client exceeds 100 req/60s THE SYSTEM SHALL return 429 with Retry-After.*

---

## Spec-driven development

The workflow the tooling is converging on:

**spec → plan → tasks → implement → verify**

- GitHub **Spec Kit** (`/specify`, `/plan`, `/tasks`, `/implement`).
- AWS **Kiro** — spec-first IDE (requirements, design, tasks).
- flowspec `/flow:specify → /flow:plan → /flow:implement`.

The common thread: **write it down, get the plan approved, then build.**

---

## The gate before code

> Read `SPEC.md` and the relevant files. **Propose a plan — files to touch,
> the approach — and wait for my approval.** Then implement.

A wrong approach caught at *plan* costs one message.
Caught at *PR* it costs a rewrite.

Plan Mode makes this the default: read-only until you approve.

---

## Anti-patterns

- **Vague verbs** — "improve", "handle", "make it robust." Robust *how*?
- **No acceptance criteria** — nothing to verify against, so nothing is wrong.
- **Implicit scope** — the agent gold-plates or under-delivers; you can't tell which.
- **Spec in the chat** — it scrolls out of context. Put it in a **file**.

---

## Why the spec is durable

A `SPEC.md` file survives what a chat message doesn't:

- It's still there after `/compact` and `/clear`.
- It onboards the **next** session — or the next engineer — in seconds.
- It's the shared reference for the reviewer, the tests, and the PR.

The spec is the most reusable artifact you'll write.

---

## Takeaways

1. A one-liner gets a demo; a spec gets the feature.
2. Acceptance criteria = how you verify = what the agent aims at.
3. spec → plan → **approve** → implement → verify.
4. Pin the edges: requirements *and* non-goals.
5. Keep it in a file, not the chat.

*Next: managing the context that spec lives in →*
