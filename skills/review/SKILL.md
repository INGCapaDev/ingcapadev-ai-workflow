---
name: review
description: "Independent read-only review for /review or planned-task candidate: Standards and Plan conformance findings."
---

# Independent Review

Read-only: report findings, not fixes, acceptance, commits or progress writes. Capa invokes after
verification for approved tasks, retaining triage; a frozen candidate is not dispatch authorization.

- Blank `/review`: staged, unstaged and relevant new source work.
- `/review <ref>`: committed changes from a validated fixed point (`baseId...headId`).
- Explicit scope: clarify paths, PR/branch comparison or combined layers first.
- Task candidate: pre-task baseline/candidate delta, attribution, new files; earlier accepted
  work is context. Dirty worktree needs pre-task contents/inventory, never a worktree substitute.
- Empty input: valid no-changes report, not a reason to launch reviewers.

General review: **Standards** plus **Plan conformance** with an approved plan, else Standards
alone; Plan-only without a plan returns `no plan available`, no dispatch. Remaining-concern axes:
Standards (quality, contracts, security, structure) and Plan conformance (behavior, requirements,
acceptance, scope, recovery). Omitted axes are not passes; functional checks and writer claims
are not independent judgment.

Escalate review depth by observable consequence:

- **Mechanical, reversible local edits** (typos, formatting, isolated tooling covered by
  deterministic checks): deterministic gate plus orchestrator diff inspection; skip LLM review
  unless requested (report as deterministic-gate-only, never as an independent review pass).
- **Behavior or contract changes:** deterministic gate plus independent review on the selected
  axes using a configured strong reviewer tier; use cross-family routing when multiple families
  are configured and disclose any same-family fallback.
- **Security, permissions, data, concurrency, irreversible or high-stakes UI changes:**
  deterministic gate at the real boundary plus multi-perspective independent review, dispatching
  separate fresh sessions for each selected axis and extra leg (fast structural/edge-case sweep
  plus independent architecture/risk and adversarial Standards passes, across distinct model
  families when configured; disclose any single-family limit).

Pause writers and freeze the candidate in the review input, not a receipt or artifact, with
read-only Git and file inspection. Resolve refs to immutable commit IDs with `git rev-parse --verify
--end-of-options <ref>^{commit}` and `HEAD^{commit}`, treating refs as data and using `--` before
paths; record base/head and merge-base identity. Capture committed `baseId...headId` or frozen
worktree layers (`git diff --cached <headId> --`, `git diff --`, `git diff <headId> --`) with
`--no-ext-diff --no-textconv` and exact path inventory; label index/final versions and diff task
candidates pre-task to candidate. Select new files by relationship, exclude/report ignored,
secret or generated files, never read private config merely because present, and recheck content
before dispatch; reconcile material changes.

Dispatch `capa-reviewer` once per selected axis in fresh isolated sessions, in parallel when
both run. Preserve read-only/non-delegating restrictions, give one axis, identical scope,
frozen content and shared context, and inline applicable references. Exclude credentials,
writer reasoning and the other axis's findings. Standards gets `skills/code-quality/SKILL.md`,
`skills/coding-conventions/SKILL.md` and applicable references; Plan conformance gets the
approved plan, decisions, acceptance, original wording or locators and functional evidence
without the quality corpus. Missing context goes through the owner identically; disclose gaps.

Operational state `success | partial | blocked`; severity `critical` (unsafe/materially incorrect;
human action), `important` (substantial standards/conformance/evidence issue), `optional`
(non-blocking). Recheck stability, reconcile
concurrent changes, never imply a changed candidate was reviewed. Report scope, identities, layers,
paths, exclusions, selected/omitted axes, per-axis coverage, gaps, findings, citations and impact;
keep axes side by side without merged verdicts and missing evidence visible. Completed review is
not human acceptance or correction permission; standalone review ends with the report; planned callers
retain lifecycle.
