# loop.md — the PR loop as a runbook

Run as `/loop 15m` after a feature goal is set. Each tick, advance the current
feature's PR toward a clean, human-merged PR. Do not stop until we have a clean PR
that the human merges.

## Rules

- Never force-push. Never push to or edit a branch that has an open PR. To change
  code under an open PR: close the PR, push to the same branch, open a new PR.
- Same branch for the whole feature; a new PR each review round.
- Never disable, skip, or weaken a test. Fix every failure — even pre-existing ones
  not caused by this change.
- Never explain away a Copilot comment: fix it, or refute it with evidence logged in
  `.logs/`.
- End-to-end, deterministic, reusable tests for everything testable — run on
  localhost via Docker. Test everything you can.
- Log all decisions and progress to `.logs/*.jsonl`.
- Never self-merge.

## Each tick

1. **No open PR yet:** verify green locally (web: lint, tsc, test, build; api: build,
   vet, test; E2E on the docker compose stack). Do one harsh, objective pre-mortem
   review and fix what it finds. Then open the PR.
2. **Ensure Copilot reviews it.** If it doesn't trigger, request it:
   `gh pr edit <pr> --add-reviewer @copilot` (or select Copilot in `gh pr create`).
3. **Read Copilot's verdict:**
   - Explicit "no comments" → **done.** Leave the PR open and green for the human.
   - Has comments → close the PR, fix all on the same branch, open a new PR,
     re-request review.
   - Review errored (couldn't review) → close the PR, open a new one on the same
     branch, force the review again, continue.

## This repo (GitHub Enterprise)

REST is SSO-gated (401). Use `gh pr create` / `gh issue create` and GraphQL for
edits/labels/reviewers; `gh pr checks <n>` for status.
