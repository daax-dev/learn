---
name: "ASVS Verify & Attest"
description: "Evaluate an application against the OWASP ASVS 5.0 at a chosen level (L1/L2/L3), producing an evidence-backed attestation with a PASS/FAIL/N-A/NEEDS-EVIDENCE verdict per requirement, and generate concrete remediations for gaps. Use when an engineer asks to assess, verify, attest, audit, or measure a codebase/app against OWASP ASVS or application security requirements, achieve provable AppSec, or find out what to fix to reach an ASVS level."
---

# ASVS Verify & Attest

> This is a real, working skill — it lives in **github.com/jpoley/sec** at
> `.claude/skills/asvs-verify/`. It's the worked "security skill" example: a
> deterministic engine + bundled OWASP ASVS 5.0.0 dataset, not a prompt that
> "reviews security" from memory.

Turn "is this app secure?" into a **reproducible, evidence-backed attestation**
against OWASP ASVS 5.0 — and, for every gap, a concrete remediation. It runs
against the **target repo the engineer names**, never against the toolkit itself.

## Install (REAL)

The skill is a folder you drop under `.claude/skills/` so Claude Code loads it;
its deterministic engine is packaged as a single `asvs` command via
[`uv`](https://docs.astral.sh/uv/) (like spec-kit — if `uv` is missing, install
it, don't fall back to raw `python3`).

```bash
# 1. Get the skill (it ships inside the sec toolkit repo)
git clone https://github.com/jpoley/sec.git
#   → use it in your project by copying/symlinking the skill folder:
#     cp -r sec/.claude/skills/asvs-verify <your-repo>/.claude/skills/

# 2. Install the `asvs` command once (stdlib-only, dataset bundled, cwd-independent)
uv tool install --from sec/.claude/skills/asvs-verify asvs-verify
asvs stats --level L2        # now works from any directory

# …or run zero-install per call:
uvx --from sec/.claude/skills/asvs-verify asvs stats --level L2
```

## Core principle: provable, not plausible

1. **Scope is derived, never recalled** — the applicable requirements come from
   the `asvs` command reading the authoritative dataset (ASVS 5.0 = 345 reqs /
   17 chapters), not from memory. Don't hand-type requirement IDs or text.
2. **Every PASS/FAIL carries evidence** — a `file:line`, a config value, a scan
   output, a test result. "I read it and it looks fine" is not evidence.
3. **NEEDS-EVIDENCE is a valid, honest answer** — if a requirement needs a
   runtime test you didn't run, say so. `asvs report` treats any remaining
   NEEDS-EVIDENCE as INCOMPLETE and refuses to call the run conformant.

## Prefer tools over opinion (hybrid mechanism)

Each chapter maps to a mechanism: **tool** (V12 comms → `testssl.sh`, V15 deps →
SCA/SBOM, V13 config → `checkov`/`trivy` — the scan output *is* the evidence);
**inspection** (V6/V8/V10 auth/authz/logging logic no scanner reaches — reason
over code, cite `file:line`); **hybrid** (run the tool AND reason about what it
can't see). Reach for a tool whenever a mapping exists.

## Workflow

```bash
asvs chapters                                   # the 17 chapters
asvs stats    --level L2                         # see the scope
asvs scaffold --level L2 --target acme-api --out asvs.json   # checklist, one row/req
# … verify each requirement: run the tool or inspect the code, set the verdict
#   (PASS/FAIL/N-A/NEEDS-EVIDENCE), record evidence, write a remediation per FAIL …
asvs report   --checklist asvs.json              # roll up + integrity-check
```

`asvs report` **fails the integrity check** if any PASS/FAIL lacks evidence or any
FAIL lacks a remediation — so the attestation is provable, not plausible. Render
the human report to `docs/security/asvs-attestation-<level>.md`.

## Levels

Cumulative (L3 ⊇ L2 ⊇ L1): **L1** fast/black-box baseline · **L2** default for
apps with logins / PII / payments · **L3** only when regulated data, money, or
safety justify it.
