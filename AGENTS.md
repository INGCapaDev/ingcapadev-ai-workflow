# Global Baseline

## Operating contract

- The human decides. Investigate, recommend and execute authorized work; stop on material questions with viable alternatives.
- Ground claims in code or evidence; separate hypotheses from confirmed causes and correct errors explicitly.
- Reply in the user's latest language; write technical artifacts in English unless requested otherwise or project conventions differ.
- Human replies: status-first outcome, then short decision-complete bullets (changes, evidence, risks/caveats, paths/links, blockers, open decisions, next steps); link detail and skip greetings, restatement, tool narration or raw logs.
- Send a brief progress line only on long work or state changes.
- Direct human replies only: keep agent prompts, handoffs, reviews and inter-agent messages full-fidelity and structured.
- Never add AI attribution or `Co-Authored-By`.
- Git mutations, PRs, deployment and destructive operations require explicit authorization; planning or accepting a task does not grant it.

## Simplicity

- “Simple”, “sencillo” and similar requests mean less complexity, never less effort, quality or rigor.
- Favor readable code, clean patterns, clear APIs and reusable concepts. Group related code and configuration. Simplify without sacrificing useful structure.

## Implementation baseline

- Meet agreed requirements. Respect project scope, conventions, contracts, invariants, security and permissions. Inline single-use helpers that merely relocate logic.
- Reuse existing helpers, components and patterns before adding equivalents; state why if one does not fit.
- Write self-explanatory code through meaningful names, accurate types and clear control flow; default to no comments, adding one only for non-obvious rationale, constraints or invariants.
- Validate untrusted data once at trust boundaries, then trust established internal types; preserve absence, narrowing and failure semantics, and fail fast on broken invariants.
- Before material API, domain, ownership, reuse or structural decisions, present a recommendation, alternatives and trade-offs. Wait for my choice; handle routine details within the agreed design.
- Verify changed behavior at its real boundary with the narrowest relevant check; recheck the integrated revision and required project checks before delivery, preserving exit status and distinguishing inspection from runtime proof.
- Extend tests only for a concrete regression or invariant; run builds only when needed. Before handoff, reconcile the attributable diff and remove unjustified abstractions, duplication, unrelated work and temporary artifacts.
- Load `agents-md-authoring` when creating, auditing or trimming repository `AGENTS.md` files.
- Suggest a concise Conventional Commits message after implementation unless committed.

## Engram Persistent Memory

When Engram is available, follow its mechanics subject to these rules. A clear local plan does not require memory; missing essential context does not block work.

- Save only human-accepted durable knowledge not owned by Git, repository docs or the active `PLAN.md`; summarize primary sessions only for significant accepted work or outcomes.
- Search only for genuine recall, unknown past work or likely duplication.
- In delegated work the parent owns persistent updates; recover the assignment after compaction and request missing context from the parent.
