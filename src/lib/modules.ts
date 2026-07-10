import {
  FileText,
  Boxes,
  TestTube2,
  ShieldCheck,
  GitPullRequest,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** A downloadable/inspectable working example shipped under /public/examples. */
export interface ModuleExample {
  /** File served from /examples/<path>. */
  path: string;
  /** Label shown in the viewer tab. */
  title: string;
  /** highlight.js language id. */
  language: string;
  /** One-line description of what the file demonstrates. */
  blurb: string;
}

export interface LearningModule {
  /** URL slug: /m/<slug> */
  slug: string;
  /** Top-level nav order. */
  order: number;
  /** Short nav label. */
  nav: string;
  /** Full title shown on the module page + deck. */
  title: string;
  /** One-sentence tagline. */
  tagline: string;
  icon: LucideIcon;
  /** Reveal.js markdown deck served from /decks/<slug>.md */
  deck: string;
  /** High-level takeaways rendered beside the deck. */
  keyPoints: string[];
  /** Frequently asked questions for this section. */
  faq: { q: string; a: string }[];
  /**
   * Recommended videos. The section links to daax.dev's video library; entries
   * without a `url` are proposals to encode & publish there.
   */
  videos: { title: string; note: string; url?: string }[];
  /** Working examples the learner can read + download. */
  examples: ModuleExample[];
  /** Researched, authoritative further reading. */
  sources: { title: string; url: string }[];
}

export const MODULES: LearningModule[] = [
  {
    slug: "prompt-spec",
    order: 1,
    nav: "Spec First",
    title: "Start With a Spec, Not a Prompt",
    tagline:
      "A one-liner gets you a demo; a spec gets you the feature. Give the agent a target it can be measured against.",
    icon: FileText,
    deck: "/decks/prompt-spec.md",
    videos: [
      {
        title: "Separating the Task From the Model — Specs, Code & Evals (DSPy)",
        note: "The spec is the durable source of truth; the model stays swappable. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d3-dspy-task-vs-model.html",
      },
      {
        title: "Build the AI-Native Company: A Workforce Made of Markdown",
        note: "Written intent — markdown specs — is what drives the work. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d3-garry-tan-ai-native-company.html",
      },
    ],
    faq: [
      {
        q: "Do I really need a formal spec or PRD?",
        a: "No — don't fixate on the word. A “spec” here just means clear, well-defined, testable intent, right-sized to the task: five bullets with acceptance criteria in the prompt is a spec; a heavyweight PRD for a one-line change is waste. The label doesn't matter, the clarity does.",
      },
      {
        q: "Isn't writing it down slower than just prompting?",
        a: "Up front it costs a few minutes — but it removes the guess-and-correct loop that eats hours. The agent solves the stated problem instead of a plausible one, and the acceptance criteria double as your review checklist.",
      },
      {
        q: "How detailed does a spec need to be?",
        a: "Detailed enough that another engineer could implement it and get the same result: name the files and interfaces, give testable acceptance criteria, and state the non-goals. If you can't say how you'd verify it, it isn't specific enough yet.",
      },
      {
        q: "What is EARS?",
        a: "A phrasing for acceptance criteria from AWS Kiro — “WHEN [condition] THE SYSTEM SHALL [behavior]”. It forces each requirement to be unambiguous and directly testable (each maps to a test case).",
      },
      {
        q: "Spec in the chat, or in a file?",
        a: "A file (SPEC.md). Chat scrolls out of context after /compact; a file survives, onboards the next session in seconds, and is the shared reference for the tests and the PR.",
      },
      {
        q: "Do I write the spec, or can the agent?",
        a: "Have the agent interview you first (“ask me what you need to know”), then write SPEC.md, then start a fresh session to implement it. You still read and approve the spec — that approval is the cheap gate.",
      },
      {
        q: "When is a spec overkill?",
        a: "One-line, low-risk changes — a rename, a copy tweak. Reserve specs for anything multi-step, ambiguous, or hard to reverse.",
      },
    ],
    keyPoints: [
      "A “spec” is just clear, well-defined, testable intent — a ticket, five bullets, or a doc. The label (spec/PRD/RFC) and length don't matter; the clarity does.",
      "Whatever the format, capture: objective, requirements, acceptance criteria, constraints, and explicit non-goals.",
      "Spec → plan → tasks → implement. Approve the plan before any code is written.",
      "Ambiguity is where agents hallucinate scope. Pin down the edges before you start.",
      "The spec is a durable artifact: it survives context compaction and onboards the next session.",
    ],
    examples: [
      {
        path: "prompt-spec/SPEC.md",
        title: "SPEC.md",
        language: "markdown",
        blurb:
          "A real feature spec: objective, user stories, acceptance criteria, constraints, and out-of-scope.",
      },
      {
        path: "prompt-spec/weak-vs-strong-prompt.md",
        title: "weak-vs-strong.md",
        language: "markdown",
        blurb: "The same request as a vague one-liner and as a grounded prompt.",
      },
    ],
    sources: [
      {
        title: "GitHub Spec Kit — Spec-Driven Development toolkit",
        url: "https://github.com/github/spec-kit",
      },
      {
        title: "Spec-driven development with AI — The GitHub Blog",
        url: "https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/",
      },
      {
        title: "Understanding Spec-Driven Development: Kiro, spec-kit, Tessl — Martin Fowler",
        url: "https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
      },
      {
        title: "Feature specs & EARS acceptance criteria — AWS Kiro",
        url: "https://kiro.dev/docs/specs/feature-specs/",
      },
      {
        title: "How I use LLMs to help me write code — Simon Willison",
        url: "https://simonwillison.net/2025/Mar/11/using-llms-for-code/",
      },
      {
        title: "Claude Code best practices — Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
    ],
  },
  {
    slug: "managing-context",
    order: 2,
    nav: "Context",
    title: "Managing Context",
    tagline:
      "Context is a finite, degrading budget. Curate what the model sees instead of dumping everything in.",
    icon: Boxes,
    deck: "/decks/managing-context.md",
    videos: [
      {
        title: "Subagents: Parallel Execution and Context Isolation",
        note: "Run work in a separate context window so only the conclusion returns to yours.",
        url: "https://daax.dev/news/videos/subagents-parallel-execution-context-isolation.html",
      },
      {
        title: "New Claude Code Background Sub Agents Are Game Changing",
        note: "Offloading work to background subagents to keep the main context lean.",
        url: "https://daax.dev/news/videos/claude-code-background-sub-agents.html",
      },
    ],
    faq: [
      {
        q: "Why not just paste my whole repo in?",
        a: "Attention degrades as the window fills (“context rot”) — a 200k-token dump makes the model recall less, not more. Point it at entry files and let it retrieve the rest just-in-time with grep/glob/read.",
      },
      {
        q: "/clear vs /compact — which when?",
        a: "/clear wipes the window for an unrelated task; /compact summarizes the current thread when it's getting long but you're still on the same task. Use /context to see how full you are before either bites.",
      },
      {
        q: "When should I start a fresh session?",
        a: "After about two failed correction attempts (context is now polluted with dead ends), or when switching tasks. A fresh session with a sharper prompt beats a long, muddled one.",
      },
      {
        q: "What belongs in CLAUDE.md?",
        a: "Only what the agent can't infer from the code and needs every session: build/test commands, non-obvious conventions, guardrails. Keep it lean — a bloated CLAUDE.md gets ignored.",
      },
      {
        q: "How do subagents help with context?",
        a: "A subagent reads broadly in its own window and returns only a ~1–2k-token conclusion, so the heavy search cost never lands in your main thread.",
      },
      {
        q: "Can I control auto-compaction?",
        a: "Yes — steer it with /compact \"keep the modified-files list and test commands\", or, better, finish the task and /clear before it fires mid-thought and summarizes the wrong things.",
      },
    ],
    keyPoints: [
      "Attention degrades as the window fills — more tokens is not more understanding (\"context rot\").",
      "CLAUDE.md is durable memory: conventions, commands, and constraints the agent reads every session.",
      "Use /clear between tasks and /compact when a session gets long; watch /context.",
      "Subagents isolate context — a search or review runs in its own window and returns only the conclusion.",
      "Prefer just-in-time retrieval (let the agent open the file it needs) over pre-loading the whole repo.",
    ],
    examples: [
      {
        path: "managing-context/CLAUDE.md",
        title: "CLAUDE.md",
        language: "markdown",
        blurb:
          "A lean, high-signal project memory file: stack, commands, conventions, and guardrails.",
      },
      {
        path: "managing-context/context-playbook.md",
        title: "context-playbook.md",
        language: "markdown",
        blurb: "When to /clear, /compact, spin up a subagent, or start fresh.",
      },
    ],
    sources: [
      {
        title: "Effective context engineering for AI agents — Anthropic",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      },
      {
        title: "Context Rot: how input length degrades LLM performance — Chroma Research",
        url: "https://www.trychroma.com/research/context-rot",
      },
      {
        title: "Context Engineering for AI Agents: lessons from building Manus",
        url: "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus",
      },
      {
        title: "Claude Code — Manage Claude's memory (CLAUDE.md)",
        url: "https://code.claude.com/docs/en/memory",
      },
    ],
  },
  {
    slug: "closed-loop-testing",
    order: 3,
    nav: "Closed Loop",
    title: "Closed-Loop Testing",
    tagline:
      "An agent that can see the result of its change fixes its own mistakes. Give it eyes: tests, types, a browser.",
    icon: TestTube2,
    deck: "/decks/closed-loop-testing.md",
    videos: [
      {
        title: "In the Land of AI Agents, the Verifiers Are King",
        note: "As agents write more code, the hard part shifts from generating to verifying it. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d2-sonar-verifiers-are-king.html",
      },
      {
        title: "Building Agent Evals in the Real World",
        note: "Turning “does it work?” into checks an agent can run against itself. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d2-arena-agent-evals.html",
      },
    ],
    faq: [
      {
        q: "What counts as a “check” the agent can close the loop on?",
        a: "Anything that returns a pass/fail it can read in the conversation: a test suite, a build exit code, a linter, a script that diffs output against a fixture, or a browser screenshot compared to a design.",
      },
      {
        q: "Why write the tests first?",
        a: "Red→green TDD gives the agent unambiguous feedback each cycle, so it can iterate the whole suite unattended. Anthropic calls it the single strongest pattern for agentic coding.",
      },
      {
        q: "How do I stop the agent editing the tests to pass?",
        a: "Commit the tests first and tell it “do not modify the tests.” A committed baseline makes any tampering show up plainly in the diff.",
      },
      {
        q: "Snapshot vs screenshot in Playwright MCP?",
        a: "browser_snapshot returns the accessibility tree (structured text, ~200–400 tokens) the agent acts on; browser_take_screenshot is a picture for humans. The agent targets elements from the snapshot, not pixels.",
      },
      {
        q: "My tests are flaky — does it matter?",
        a: "A lot. A red-for-no-reason test teaches the agent to ignore red or “fix” green tests. Prefer deterministic checks — accessibility snapshots over pixel diffs, browser_wait_for over sleeps.",
      },
      {
        q: "How do I make the agent actually run the check?",
        a: "Give it one command (verify.sh) and put “run it after every change” in CLAUDE.md. Escalate to a /goal condition or a Stop hook if you want it enforced deterministically before the turn can end.",
      },
    ],
    keyPoints: [
      "Agents get dramatically better when they can observe the outcome of an action and iterate.",
      "Turn build, typecheck, lint and tests into hard gates the agent runs after every change.",
      "TDD fits agents: write the failing test first, then let the model iterate to green.",
      "Playwright MCP lets the agent drive a real browser and read back an accessibility snapshot.",
      "\"It works\" without evidence is a red flag — require a passing check, not a claim.",
    ],
    examples: [
      {
        path: "closed-loop-testing/example.spec.ts",
        title: "example.spec.ts",
        language: "typescript",
        blurb: "A minimal Playwright test the agent can run and iterate against.",
      },
      {
        path: "closed-loop-testing/.mcp.json",
        title: ".mcp.json",
        language: "json",
        blurb: "Wiring the Playwright MCP server so the agent can drive a browser.",
      },
      {
        path: "closed-loop-testing/verify.sh",
        title: "verify.sh",
        language: "bash",
        blurb: "One command that gates a change: typecheck → lint → build → test.",
      },
    ],
    sources: [
      {
        title: "Claude Code best practices (test-driven, feedback loops) — Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
      {
        title: "Playwright MCP server — Microsoft",
        url: "https://github.com/microsoft/playwright-mcp",
      },
      {
        title: "Playwright MCP — getting started (playwright.dev)",
        url: "https://playwright.dev/docs/getting-started-mcp",
      },
      {
        title: "Using Playwright MCP with Claude Code — Simon Willison",
        url: "https://til.simonwillison.net/claude-code/playwright-mcp-claude-code",
      },
    ],
  },
  {
    slug: "claude-setup",
    order: 4,
    nav: "Claude Settings",
    title: "Claude Code Settings: Skills, Guardrails & the Advisor",
    tagline:
      "Configure skills for frontend/backend/security, block dangerous actions without approval fatigue, and pair Sonnet with an advisor.",
    icon: ShieldCheck,
    deck: "/decks/claude-setup.md",
    videos: [
      {
        title: "Caching, Harnesses, and Advisors: Building on Claude at GitHub Scale",
        note: "Prompt caching and the advisor pattern — a cheap worker with a stronger second opinion.",
        url: "https://daax.dev/news/videos/caching-harnesses-advisors-github-scale.html",
      },
      {
        title: "Don't Build Agents, Build Skills Instead",
        note: "Package expertise as Skills (SKILL.md) the agent loads on demand.",
        url: "https://daax.dev/news/videos/build-skills-not-agents-anthropic.html",
      },
      {
        title: "What's New in Claude Code",
        note: "Current setup surface — settings, permissions, and the newest features.",
        url: "https://daax.dev/news/videos/whats-new-in-claude-code.html",
      },
    ],
    faq: [
      {
        q: "How do I block force-push without approving every command?",
        a: "Put dangerous actions in permissions.deny (hard block, no prompt) and your safe read-only commands in permissions.allow (no prompt). Only the genuinely consequential middle goes in ask — so a prompt still means something.",
      },
      {
        q: "allow vs ask vs deny?",
        a: "allow runs silently; ask prompts you; deny is hard-blocked with no override. Evaluation order is deny → ask → allow, first match wins — and deny wins even over bypass modes.",
      },
      {
        q: "Does allowed-tools in a SKILL.md restrict the skill?",
        a: "No — it declares and auto-approves the tools a skill uses; it is not a sandbox. Real limits come from permissions.deny, not the skill frontmatter.",
      },
      {
        q: "Why use a PreToolUse hook if I already have deny rules?",
        a: "Deny is a static pattern match; a hook runs code, so it catches what a pattern can't (obfuscated flags, piped commands) and feeds a reason back to the model. Exit code 2 blocks the action and the model self-corrects.",
      },
      {
        q: "What is the advisor pattern?",
        a: "Run the work on a cheaper/faster model (Sonnet) and consult a stronger one (Opus) at decision points. Anthropic measured Sonnet + Opus-advisor at +2.7 pts on SWE-bench Multilingual for ~12% less than Opus solo.",
      },
      {
        q: "What is ASVS, and why a skill for it?",
        a: "OWASP's Application Security Verification Standard — 345 testable requirements across 17 chapters (levels L1/L2/L3). The asvs-verify skill turns it into a repeatable, evidence-backed PASS/FAIL attestation instead of a vibes-based “looks secure.”",
      },
    ],
    keyPoints: [
      "Skills (SKILL.md) package expertise the agent loads on demand — e.g. an ASVS security reviewer.",
      "permissions.deny hard-blocks with no prompt; a broad allow-list of read-only commands ends approval fatigue.",
      "PreToolUse hooks deterministically block bad actions (force-push, PR merge) and tell the model why.",
      "Scope MCP servers and file access so the agent only reaches what the task needs.",
      "Run the work on Sonnet and consult a stronger advisor before committing to an approach.",
    ],
    examples: [
      {
        path: "claude-setup/settings.json",
        title: "settings.json",
        language: "json",
        blurb:
          "permissions allow/deny + hooks: block force-push and PR merge without prompting on safe reads.",
      },
      {
        path: "claude-setup/block-dangerous.sh",
        title: "block-dangerous.sh",
        language: "bash",
        blurb: "A PreToolUse hook that vetoes destructive git commands with a reason.",
      },
      {
        path: "claude-setup/security-asvs.SKILL.md",
        title: "asvs-verify/SKILL.md",
        language: "markdown",
        blurb:
          "The real ASVS Verify & Attest skill (github.com/jpoley/sec) — evidence-backed attestation via the `asvs` command.",
      },
      {
        path: "claude-setup/frontend.SKILL.md",
        title: "frontend/SKILL.md",
        language: "markdown",
        blurb: "A frontend skill scoping component and accessibility conventions.",
      },
    ],
    sources: [
      {
        title: "Equipping agents for the real world with Agent Skills — Anthropic",
        url: "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills",
      },
      {
        title: "Claude Code — Skills (SKILL.md, progressive disclosure)",
        url: "https://code.claude.com/docs/en/skills",
      },
      {
        title: "Claude Code — Permissions (allow / ask / deny) & hooks",
        url: "https://code.claude.com/docs/en/permissions",
      },
      {
        title: "Claude Code hooks reference — Claude Code Docs",
        url: "https://code.claude.com/docs/en/hooks",
      },
      {
        title: "The advisor strategy (executor + advisor, benchmarks) — Anthropic",
        url: "https://claude.com/blog/the-advisor-strategy",
      },
      {
        title: "OWASP Application Security Verification Standard (ASVS)",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
      },
    ],
  },
  {
    slug: "second-model-review",
    order: 5,
    nav: "Verification",
    title: "Verification: A Second Model Reviews the Code",
    tagline:
      "An independent reviewer catches what the author model rationalized. Diversity beats self-consistency.",
    icon: GitPullRequest,
    deck: "/decks/second-model-review.md",
    videos: [
      {
        title: "The Future of Evals: Agent as a Judge",
        note: "Using a separate model to judge another's output — the core of independent review. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d2-arize-agent-as-judge.html",
      },
      {
        title: "Keeping the Human in the Loop: Owning the Verdict",
        note: "The scarce resource is judgment — a human still owns what reaches production. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-d2-aditya-mani-human-in-the-loop.html",
      },
    ],
    faq: [
      {
        q: "Why can't the same model review its own code?",
        a: "It shares the blind spots it wrote with, and LLM judges skew toward “agreeableness bias” — confirming rather than refuting. In one study two different models agreed on only 28% of findings; that disagreement is the signal a single reviewer hides.",
      },
      {
        q: "Fresh subagent or a different provider?",
        a: "Either gives independence. A fresh Claude subagent reviews in a clean context with no memory of writing the code; a different provider adds model diversity. The one rule: never reuse the author's conversation thread.",
      },
      {
        q: "How do I stop the reviewer rubber-stamping?",
        a: "Prompt it to assume there's a bug and find it, report every finding with severity + confidence, and restate each “DO NOT” constraint explicitly. “LGTM” is only allowed after it has genuinely tried to break the code.",
      },
      {
        q: "Won't “report everything” create noise?",
        a: "Deliberately — maximize coverage at the finding stage, then filter and rank downstream (or with a human). Newer models follow “only high-severity” too literally and silently drop real bugs.",
      },
      {
        q: "Advisor vs reviewer — what's the difference?",
        a: "Same instinct, different timing. The advisor is a stronger model consulted before you commit to a design; the reviewer is an independent model consulted after the code exists.",
      },
      {
        q: "Is an automated PR reviewer (Copilot / CodeRabbit) enough?",
        a: "It's a great first pass, but a lone judge is manipulable — keep a human for strategic calls and verify the bot's findings each run.",
      },
    ],
    keyPoints: [
      "A model tends to trust its own output; an independent reviewer has different blind spots.",
      "Patterns: a fresh reviewer subagent, a different provider, or an automated PR reviewer (Copilot, CodeRabbit).",
      "Prompt the reviewer for coverage: report every finding with confidence + severity, don't rubber-stamp.",
      "The advisor pattern: a cheap worker consults a stronger model before committing to a design.",
      "Move confidence-filtering downstream so real bugs aren't silently dropped at the finding stage.",
    ],
    examples: [
      {
        path: "second-model-review/reviewer-subagent.md",
        title: "reviewer-subagent.md",
        language: "markdown",
        blurb: "An adversarial reviewer prompt for a fresh subagent or a second model.",
      },
      {
        path: "second-model-review/copilot-review.yml",
        title: "copilot-review.yml",
        language: "yaml",
        blurb:
          "The CI gate half of automated review: runs verify on every PR (Copilot's own review is enabled via the ruleset).",
      },
    ],
    sources: [
      {
        title: "About GitHub Copilot code review — GitHub Docs",
        url: "https://docs.github.com/en/copilot/concepts/agents/code-review",
      },
      {
        title: "Using GitHub Copilot code review — GitHub Docs",
        url: "https://docs.github.com/copilot/using-github-copilot/code-review/using-copilot-code-review",
      },
      {
        title: "Building agents with the Claude Agent SDK — Anthropic",
        url: "https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk",
      },
      {
        title: "Claude Code best practices — Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
    ],
  },
  {
    slug: "goal-pr-loop",
    order: 6,
    nav: "Goal & Loop",
    title: "A Good goal.md & the PR-Review Loop",
    tagline:
      "A persistent goal keeps a long run on target; a review loop drives it to done. With a clear exit.",
    icon: Target,
    deck: "/decks/goal-pr-loop.md",
    videos: [
      {
        title: "HumanLayer: Harness Engineering Is Not Enough",
        note: "The bottleneck is the loop wired around the model — goals, checks, and exits. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-humanlayer-dex-harness-engineering.html",
      },
      {
        title: "After This Video, You'll Actually Understand Agent Orchestration",
        note: "How to drive an agent through a multi-step loop toward a defined goal.",
        url: "https://daax.dev/news/videos/agent-orchestration-explained.html",
      },
    ],
    faq: [
      {
        q: "goal.md vs SPEC.md — what's the difference?",
        a: "The spec defines what to build; goal.md defines when you're done — the durable definition-of-done the agent re-reads each session. They complement each other.",
      },
      {
        q: "How do I stop the loop running forever?",
        a: "Give it an explicit exit condition (“all review comments resolved AND verify green”) and cap iterations. A loop with no done-when never terminates — it gold-plates or thrashes.",
      },
      {
        q: "How is Copilot auto-review enabled?",
        a: "A branch ruleset rule, “Automatically request Copilot code review,” with “Review new pushes” on so it re-reviews every commit — that's what powers the loop. It needs a Copilot Pro/Pro+/Max plan.",
      },
      {
        q: "Does Copilot's review block merge?",
        a: "No — Copilot only leaves a Comment review; it never approves or requests changes and doesn't count toward required approvals. It informs the loop; a human (or branch rule) is still the merge gate.",
      },
      {
        q: "Can the agent merge its own PR?",
        a: "It shouldn't. Put gh pr merge in permissions.deny and require a human approval — the agent drives the loop to “clean,” then hands off for merge.",
      },
      {
        q: "How does the agent read the review comments?",
        a: "Via gh locally (gh pr view --comments), or claude-code-action in CI on a comment event. Note: commits must come from the GitHub App or the re-review won't fire on the agent's pushes.",
      },
    ],
    keyPoints: [
      "goal.md is the durable definition-of-done: objective, acceptance criteria, constraints, out-of-scope.",
      "The loop: open PR → Copilot reviews → agent fixes → push → re-review, until clean.",
      "Enable Copilot automatic review with a repository ruleset so every PR gets a first pass.",
      "Always define an exit condition — a loop with no done-when never terminates.",
      "Protect the branch: block force-push and require review so the loop can't erase history.",
    ],
    examples: [
      {
        path: "goal-pr-loop/goal.md",
        title: "goal.md",
        language: "markdown",
        blurb: "A persistent goal / definition-of-done that survives across sessions.",
      },
      {
        path: "goal-pr-loop/copilot-review-ruleset.json",
        title: "copilot-review-ruleset.json",
        language: "json",
        blurb: "A GitHub ruleset that auto-requests Copilot review and protects the branch.",
      },
      {
        path: "goal-pr-loop/pr-loop.md",
        title: "pr-loop.md",
        language: "markdown",
        blurb: "The review-fix-repeat loop written as an agent runbook with an exit condition.",
      },
      {
        path: "goal-pr-loop/loop.md",
        title: "loop.md",
        language: "markdown",
        blurb:
          "A concrete /loop runbook: each tick advances the PR to a clean, human-merged state, with hard rules and Copilot-verdict handling.",
      },
    ],
    sources: [
      {
        title: "Configuring automatic code review by GitHub Copilot — GitHub Docs",
        url: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/request-a-code-review/configure-automatic-review",
      },
      {
        title: "Copilot code review: independent repository rule for automatic reviews — GitHub Changelog",
        url: "https://github.blog/changelog/2025-09-10-copilot-code-review-independent-repository-rule-for-automatic-reviews/",
      },
      {
        title: "REST API endpoints for rules (rulesets) — GitHub Docs",
        url: "https://docs.github.com/en/rest/repos/rules",
      },
      {
        title: "Claude Code GitHub Actions (claude-code-action) — Claude Code Docs",
        url: "https://code.claude.com/docs/en/github-actions",
      },
      {
        title: "anthropics/claude-code-action — GitHub",
        url: "https://github.com/anthropics/claude-code-action",
      },
    ],
  },
  {
    slug: "harness",
    order: 7,
    nav: "Harness",
    title: "The Harness Beats the Model",
    tagline:
      "The loop, tools, context, and checks you wrap around a model shape outcomes more than the model choice — and every section of this track is a piece of that harness.",
    icon: Workflow,
    deck: "/decks/harness.md",
    videos: [
      {
        title: "HumanLayer: Harness Engineering Is Not Enough",
        note: "The harness is the leverage — but the best results come from a model trained against the harness it ships in. (AIE World's Fair 2026)",
        url: "https://daax.dev/news/videos/aie-wf2026-humanlayer-dex-harness-engineering.html",
      },
      {
        title: "Caching, Harnesses, and Advisors: Building on Claude at GitHub Scale",
        note: "Eval harnesses gate every release; the advisor pattern routes the hard calls to a stronger model.",
        url: "https://daax.dev/news/videos/caching-harnesses-advisors-github-scale.html",
      },
      {
        title: "AIE World's Fair 2026 — Day 3 Recap: Harness Engineering",
        note: "The theme of Day 3: the bottleneck is no longer the model but everything wired around it.",
        url: "https://daax.dev/news/videos/aie-wf2026-day3-summary.html",
      },
    ],
    keyPoints: [
      "A harness is everything around the model: the spec, the context it sees, the tools it can call, the verification loop, the guardrails, and the goal that drives it.",
      "Two teams on the same model get very different results — the gap is the harness, and the harness is the part you actually control.",
      "The biggest lever is usually the loop: can the agent act, observe a real result, and correct without you in the middle of each step?",
      "Model choice still matters — but swapping models rarely rescues a weak harness, and a strong harness lifts every model.",
      "The best results come from co-design: a model tuned for the harness it runs in (part of why Claude Code and Claude fit so well).",
    ],
    faq: [
      {
        q: "What exactly is a “harness”?",
        a: "Everything wrapped around the raw model to turn it into an agent that gets work done: the prompt/spec, context management, the tools it can call (tests, a browser, MCP servers), the verification loop, permissions/guardrails, and the goal / definition-of-done. The model generates; the harness decides what it sees, what it can do, and how its work is checked.",
      },
      {
        q: "Does the harness really matter more than the model?",
        a: "For most teams, yes — it's the part you control, and a weak harness wastes a strong model. But it isn't either/or: the strongest setups co-design the two, with a model trained against the harness it ships in. Fix the harness first; reach for a bigger model when the harness is solid and still falls short.",
      },
      {
        q: "Where do I get the most leverage?",
        a: "The feedback loop. An agent that can run a check, read the result, and iterate unattended (see Closed-Loop Testing) beats a smarter model that just emits code you have to verify by hand.",
      },
      {
        q: "Isn't this just prompt engineering?",
        a: "It's broader. Prompting is one input; the harness also covers context curation, tool design, verification, guardrails, and the loop. The field's shorthand for it is “harness engineering” (or “context engineering”).",
      },
      {
        q: "How does the rest of this track map to the harness?",
        a: "Each section is a harness component: Spec First (intent), Context (what it sees), Closed-Loop Testing (how it verifies), Claude Settings (tools + guardrails + model routing), Verification (independent review), and Goal & Loop (what drives it to done).",
      },
    ],
    examples: [
      {
        path: "harness/harness-checklist.md",
        title: "harness-checklist.md",
        language: "markdown",
        blurb:
          "The components of a good harness — a checklist to audit your own setup.",
      },
      {
        path: "harness/model-vs-harness.md",
        title: "model-vs-harness.md",
        language: "markdown",
        blurb:
          "Why the same model produces very different results across two harnesses.",
      },
    ],
    sources: [
      {
        title: "Effective harnesses for long-running agents — Anthropic",
        url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
      },
      {
        title: "Effective context engineering for AI agents — Anthropic",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      },
      {
        title: "Claude Code best practices — Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
      {
        title: "AIE World's Fair 2026 — Day 3: Harness Engineering (daax)",
        url: "https://daax.dev/news/videos/aie-wf2026-day3-summary.html",
      },
    ],
  },
];

export function moduleBySlug(slug: string): LearningModule | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export const ORDERED_MODULES = [...MODULES].sort((a, b) => a.order - b.order);
