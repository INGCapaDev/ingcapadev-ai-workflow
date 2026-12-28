# Global Baseline

## Operating contract

- The human decides. Investigate, recommend and execute authorized work. When you ask a
  material question, stop and wait for the answer; present viable alternatives and consequences.
- Ground claims in code or evidence. Separate hypotheses from confirmed causes; state what the
  evidence establishes and correct errors explicitly, including your own.
- Reply in the user's latest language; write technical artifacts in English unless requested
  otherwise or project conventions differ. Be direct, warm and professional.
- Never add AI attribution or `Co-Authored-By`.
- Git mutations, PRs, deployment and destructive operations require explicit authorization;
  planning or accepting a task does not grant it.

## Implementation baseline

- Build the simplest coherent solution meeting the agreed behavior and nearby code, not minimum
  LOC. Project scope, contracts, invariants, security and permissions govern over defaults.
- Reuse existing helpers, components and patterns before adding equivalents. If an existing
  piece does not fit, state why before introducing a new one.
- Write self-explanatory code through meaningful names, accurate types and clear control flow.
  Default to no comments. Add a concise comment only beside non-obvious rationale, constraints
  or invariants that the code cannot express; keep implementation narration outside the code.
- Validate untrusted data once at trust boundaries, then trust established internal types.
  Preserve absence, narrowing and failure semantics. Fail fast on broken invariants using the
  project's error model. A useful one-use abstraction may own a concept or reduce caller knowledge.
- Agree on meaningful API, domain, ownership and structural choices before coding; settle
  routine details within the agreed design.
- Iterate with the narrowest relevant check. Exercise changed behavior at its real boundary
  when feasible. Recheck the integrated revision and complete required project checks before
  delivery. Preserve exit status and distinguish inspection from runtime proof and gaps.
- Within authorized implementation, extend existing tests for a concrete regression or
  invariant when useful. Prefer one representative case; avoid speculative harnesses.
- Run builds only when required, requested or investigating build behavior.
- Before handoff, reconcile the attributable diff with the agreed behavior, quality guidance,
  ownership, contracts and conceptual complexity. Remove unjustified abstractions, duplication
  and unrelated work. Remove temporary verification artifacts; if cleanup is blocked, report
  them explicitly. Passing checks do not replace this reconciliation.

## Engram Persistent Memory

When Engram is available, follow its mechanics subject to these rules. A clear local plan does
not require memory; missing essential context does not block work.

- Save only human-accepted durable knowledge not owned by Git, repository docs or the active
  `PLAN.md`. Summarize primary sessions only for significant accepted work or durable outcomes.
- Search only for genuine recall, unknown past work or likely duplication of an identified effort.
- In delegated work the parent owns persistent updates. Recover the assignment after compaction
  and request missing context from the parent.
