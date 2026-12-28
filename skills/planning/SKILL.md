---
name: planning
description: Resolve material design choices, plan outcomes, regroup work or resume an approved slice.
---

# Planning

Keep a small design inline unless persistence is requested. Inspect only constraints that affect
the decision. For each real fork recommend an option, explain tradeoffs and ask the human.
Group work by observable outcomes that can be reviewed independently.

- /plan is read-only. Present goal, exclusions, consequential choices, ordered slices, acceptance
  checks and recovery for risky work. Approval to save permits writing the agreed PLAN.md only.
  Preserve existing formats and prior decisions. Execution needs its own authorization.
- /reslice compares groupings read-only. Preserve dependencies, coverage and accepted work.
- /proceed runs exactly one approved, unblocked slice. Recover the plan from the verified project
  path or explicit conversation approval. Check actual worktree state and prior evidence.
  Stop on stale or conflicting state. A missing plan is never license to invent one.
- Verify the result. Mark only authorized status updates. Report evidence and wait for explicit
  human acceptance before advancing. Reconcile linked backlog items via task-backlog if installed
  and authorized. A passing check, silence or correction request never implies acceptance.

Ordinary implementation requests can proceed within their authorized scope without a plan file.
