# Verification

### A second, independent model reviews the code — independence beats self-consistency

---

## Why a model shouldn't grade itself

The model that wrote the code has already **rationalized** it. Ask it to review
its own work and it tends to confirm its own choices — same assumptions, same
blind spots.

An **independent** reviewer has *different* blind spots. Where they don't
overlap, bugs surface.

---

## The LLM-as-judge idea

Using one model to evaluate another's output is a well-worn pattern
(LLM-as-judge). The lesson that transfers to code review:

- A **separate** evaluator catches failure modes the author is blind to.
- **Diversity** of models/prompts finds more than repetition of one.
- Independence is the whole point — a judge that saw the author reason is half-compromised.

---

## Three ways to get independence

1. **Fresh subagent** — a new Claude context with a reviewer prompt, no memory
   of writing the code.
2. **Different provider** — paste the diff into a second model entirely.
3. **Automated PR reviewer** — Copilot / CodeRabbit review every PR on GitHub.

Cheapest to strongest independence, roughly top to bottom.

---

## Prompt the reviewer for coverage

The failure mode of AI review is the **rubber stamp**. Counter it:

> You did **not** write this code. Assume there is at least one real bug and
> find it. For each finding: file:line, severity, confidence, a concrete
> failing input, and the fix. Report everything — including low-confidence
> findings. "LGTM" is only allowed after you've tried to break it.

---

## Report everything, filter downstream

Newer models follow "only report high-severity" *literally* — and silently drop
real bugs at the finding stage.

So split the job:

- **Finding stage** → maximize coverage. Every issue, with confidence + severity.
- **Filtering stage** → a separate pass (or a human) ranks and drops.

Move the confidence filter *out* of the finder.

---

## The advisor, again

The reviewer pattern and the advisor pattern are the same instinct:

- **Advisor** — a stronger model consulted *before* you commit to a design.
- **Reviewer** — an independent model consulted *after* the code exists.

Catch the flawed plan early; catch the flawed line late. Both cheaper than prod.

---

## Adversarial verification

For high-stakes changes, don't ask one reviewer "is this fine?" — ask several
to **refute** it, each from a different angle:

- correctness · security · "does it actually reproduce the bug?"

Kill a finding only if the skeptics can't. Perspective diversity beats asking
the same question louder.

---

## Anti-patterns

- **Self-review with no independence** — the author model nodding along.
- **A reviewer that just agrees** — no findings ≠ no bugs.
- **One reviewer, one lens** — misses the failure modes that lens can't see.
- **Filtering at the finder** — real bugs dropped before anyone sees them.

---

## Takeaways

1. A model trusts its own output; an **independent** reviewer doesn't.
2. Independence via fresh subagent, a different provider, or automated PR review.
3. Prompt for **coverage** — findings with confidence + severity, no rubber stamp.
4. Filter downstream, not at the finding stage.
5. Advisor (before) + reviewer (after) = two cheap catches before prod.

*Next: a goal file and a review loop that drives to done →*
