# Planned execution and resume

Parent Capa procedure for an approved plan. The orchestrator owns routing, delegation, assurance
and authorization; this reference owns the planned-task sequence. Use the approved plan locator,
not an assumed root `PLAN.md`. Resolve installation-relative locators with the orchestrator's
capability rules, not against the application cwd.

## Execute one planned slice

1. **Reconcile.** Read the active plan and needed references. Confirm authorization, current
   slice, approved scope, acceptance, seam, recovery, worktree and evidence. Preserve earlier
   accepted work and unrelated changes. Capture the pre-slice index/final contents, new-path
   inventory and attribution for review; `HEAD` alone is insufficient on a dirty worktree. Do
   not mutate while ownership, plan, code or evidence conflicts remain.

2. **Implement and prove.** Implement inline or with bounded writers; Capa owns integration and
   evidence. Pause at agreed diff previews without changing status or treating feedback as
   acceptance. Inside the approved slice, verify and correct clear defects without pausing after
   each routine step. Stop for material choices, contract or scope changes, security, delivery
   or unresolved failure.

   Use the smallest adequate evidence: inspection or flow tracing when sufficient, targeted
   checks when behavior or runtime proof is required. Reuse valid evidence; new tests stay
   human-requested or project-required. Routine builds, blanket suites and extra checkers are not
   default proof. If verifier setup or repair becomes substantial relative to the task, pause and
   propose a smaller path or seek approval.

3. **Independent review when approved.** Human diff review is the normal checkpoint. Once review
   is requested or approved, pause writers and invoke `skills/review/SKILL.md` to select axes and
   freeze the current-slice candidate with context, decisions and functional or recovery
   evidence. Reviewers receive no writer reasoning or other-axis findings. A skipped axis is not
   a PASS; disclose omitted coverage without inventing a passing review.

4. **Triage and correct.** Evaluate evidence-backed findings. Capa may fix clear defects within
   agreed behavior, interfaces, ownership and scope directly or through a worker. Optional style,
   disputed findings, material API/domain/ownership choices, scope changes and consequential
   operations go to the human. A clean candidate needs no correction pass.

5. **Validate the correction.** Run affected checks and confirm accepted findings were addressed,
   reusing valid unchanged evidence. A subtle correction may justify scoped read-only validation,
   not a second broad review or extra checker. Distinguish the reviewed candidate from corrected
   code; correction validation is not re-review. Further material issues return to the human.

6. **Reconcile and present.** Inspect the complete attributable diff, scope, companions,
   exclusions, acceptance, evidence and recovery. Show the final diff, decisions, checks and
   results, findings and dispositions, corrections, reused evidence and limitations. Record
   milestone evidence and status in the plan, not every tool call. Mark `ready-for-review` only
   when the final candidate is HUMAN-ready after verification, requested or approved review and
   correction checks. Stop for the human after every planned slice, including those needing no
   independent review. Useful incomplete work stays `pending` with a concrete blocker. Missing
   proof, stale candidates and unresolved material issues never become PASS or readiness.

## Human transitions

`skills/planning/references/plan-format.md` owns schema, statuses and evidence. Capa writes
implementation milestones; `complete` requires explicit human acceptance.

- Approval-only of the presented candidate accepts it and stops; the human decides whether to
  continue to the next slice.
- Explicit `/proceed` after the unchanged HUMAN-ready candidate accepts it and starts exactly one
  next slice; explicit approval plus continuation does the same.
- Adjustments stay `pending` with affected proof. Material changes to design, scope, seam or
  recovery need agreement before mutation.
- Delivery and destructive-operation authorization stays with AGENTS; plan approval or
  commit-sized grouping is not permission.

After final acceptance, reconcile a linked project backlog only when context already identifies
it and `task-backlog` is installed; otherwise stop without backlog discovery. The skill owns
cleanup authorization; this adds no stage.

## Resume and recovery

Read one unambiguous plan and needed references; check actual code and candidate-specific
evidence; preserve partial or accepted work. Fetch memory only for genuine prior-context signals
under AGENTS; memory is not plan authority. Reuse valid evidence and avoid rereading unchanged
corpora. If evidence is missing or stale, identify the affected candidate or check and gather
safe read-only proof; keep readiness blocked.

If plan, worktree or ownership disagrees, preserve the patch and evidence, identify attributable
paths, classify recovery as coherent, incomplete, unsafe or unknown, and ask the concrete
conflict decision with approved options. No automatic reset, revert or relaunch. Resume mutation
only after reconciliation or explicit recovery authorization.
