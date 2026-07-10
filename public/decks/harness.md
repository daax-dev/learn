# The Harness Beats the Model

### The scaffolding around the model does more for your results than the model choice

---

## What we mean by "harness"

The model generates text. The **harness** is everything you wrap around it to
turn that into useful work:

- the **spec** — what you're asking for
- the **context** the model sees
- the **tools** it can call — tests, a browser, MCP servers
- the **verification** loop that checks its work
- the **guardrails** on what it's allowed to do
- the **goal** that drives it to done

The model writes; the harness decides what it sees, what it can do, and how the
work gets checked.

---

## Why it matters more than the model

Give two teams the same model. One gets steady, reviewable results; the other
gets confident nonsense. The difference is almost always the harness — and the
harness is the part you actually control.

A bigger model rarely rescues a weak harness. A strong harness lifts every model
you run through it.

---

## The biggest single lever: the loop

Most of the leverage is in the feedback loop. Can the agent:

1. take an action,
2. **observe a real result** (a test, a build, a screenshot), and
3. correct — without you in the middle of every step?

A model that can check its own work beats a smarter one that just hands you code
to verify by hand.

---

## It's not model *or* harness

The strongest setups **co-design both**. A model tuned for the harness it ships
in does better than a raw model dropped into a generic loop — part of why Claude
and Claude Code fit together well.

So: build the harness first. Reach for a bigger model when the harness is solid
and still comes up short — not before.

---

## This whole track is a harness

Each section is one component:

| Section | Harness role |
| --- | --- |
| Spec First | the intent |
| Context | what the model sees |
| Closed-Loop Testing | how it verifies its work |
| Claude Settings | tools, guardrails, model routing |
| Verification | an independent check |
| Goal & Loop | what drives it to done |

Put together, they're the harness.

---

## A quick self-audit

Ask of your current setup:

- Is the **intent** written down and checkable?
- Is the **context** curated, or is everything dumped in?
- Can the agent **run a check** and read the result?
- Are dangerous actions **blocked** without constant prompts?
- Is there a **definition of done** and an exit?

Gaps here matter more than which model you picked.

---

## Takeaways

1. The harness is everything around the model — spec, context, tools, checks, guardrails, goal.
2. Same model, different harness → very different results. The harness is yours to build.
3. The feedback loop is the biggest lever.
4. Co-design beats model-swapping: a model tuned for its harness wins.
5. Every section of this track is a piece of the harness.

*You've seen the parts — now go build the harness.*
