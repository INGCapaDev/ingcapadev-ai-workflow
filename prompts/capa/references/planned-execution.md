# Planned execution and resume

Parent Capa procedure for an approved plan. The orchestrator owns routing, delegation, assurance and
authorization; this reference owns the planned-task sequence. Use the approved plan locator.

## Execute one planned slice

1. **Reconcile.** Read the active plan and references; confirm authorization, slice, scope, acceptance,
   seam, recovery, worktree and evidence. Preserve accepted and unrelated changes; do not mutate on conflicts.
2. **Implement and prove.** Implement inline or with bounded writers; Capa owns integration and evidence.
   Fix clear defects inside the slice without routine pauses; stop for material choices, contract or scope
   changes, security, delivery or unresolved failure. Use minimal adequate evidence and follow AGENTS.
3. **Independent review when approved.** Human diff review is the normal checkpoint. Once review is
   requested or approved, pause writers and invoke `skills/review/SKILL.md` to select axes and freeze the
   candidate with context, decisions and evidence. Reviewers receive no writer reasoning or other-axis
   findings; a skipped axis is not a PASS.
4. **Triage, correct and validate.** Evaluate evidence-backed findings; Capa may fix clear defects within
   agreed behavior, interfaces, ownership and scope directly or through a worker. Optional style, disputed
   findings, material API/domain/ownership choices, scope changes and consequential operations go to the
   human. Run affected checks, confirm accepted findings were addressed, and reuse valid evidence.
5. **Reconcile and present.** Inspect the complete attributable diff, scope, acceptance, evidence and
   recovery. Show the final diff, decisions, checks, findings and limitations; record milestone evidence
   and status in the plan. Mark `ready-for-review` only when the candidate is HUMAN-ready, and stop for the
   human after every slice. Useful incomplete work stays `pending`; missing proof or unresolved material
   issues never become PASS or readiness.

## Human transitions

`skills/planning/references/plan-format.md` owns schema, statuses and evidence. Capa writes milestones;
`complete` requires explicit human acceptance. Approval-only accepts the presented candidate and stops;
explicit `/proceed` after an unchanged HUMAN-ready candidate accepts it and starts one next slice.
Adjustments stay `pending` with affected proof. Material design, scope, seam or recovery changes need
agreement before mutation; delivery and destructive operations require explicit authorization.

## Resume and recovery

Read one unambiguous plan and references; separate accepted work from implemented, unverified or blocked
outcomes using actual code and candidate evidence. Preserve partial work. Memory is not plan authority;
fetch it only for genuine prior-context signals. Keep readiness blocked when evidence is missing or stale.
If plan, worktree or ownership disagrees, preserve the patch and evidence, identify attributable paths,
classify recovery, and ask with approved options. No automatic reset, revert or relaunch; resume mutation
only after reconciliation or explicit recovery authorization.
