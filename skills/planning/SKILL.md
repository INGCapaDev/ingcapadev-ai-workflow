---
name: planning
description: "Plan material changes, catch up read-only on existing work or compare groupings with /reslice."
---

# Planning

For status or catch-up, reconcile decisions and plan with the diff and checks; reply with a
compact, theme-grouped briefing (what changed, what is settled, what is blocked, one concrete next
action) without raw ledger or tool dumps, distinguishing accepted, implemented, unverified and
blocked outcomes. Planning authorizes read-only investigation and a proposal; persisting `PLAN.md`
needs explicit final approval, implementation separate authorization. `/reslice` or grouping
comparison follows [read-only regrouping](references/reslice.md).

## Facts and choices

Inspect enough to explain requested behavior, owner, contracts and checks; small, understood
work gets small context and proposal. Check native capabilities before custom integration;
compare upgrade migration cost with custom maintenance, ask the human. Separate verified **facts**,
**established decisions** (follow unless contradicted) and **material choices** (human); load
task-critical references, leave quality judgment to reviewers; explain alternatives when evidence
contradicts.

Use evidence and project decisions first. For consequential choices with settled prerequisites,
state alternatives, tradeoffs and recommendation, then pause; defer dependents. Agree meaningful
APIs (including callers), domain models, ownership and structure before coding; routine details
stay inside. Keep unanswered choices visible; done when behavior, constraints and design agree.

## Design tracer-bullet slices

State intended behavior, scope, acceptance, choices, rationale, interactions, contracts and
compatibility, referencing existing owners/patterns; resolve new material questions before slices.

Design a few independently useful outcomes with coherent supporting changes. Split unrelated
outcomes when review benefits; group shared contract or dependency. Explain dependencies,
remaining work and why a split leaves an invalid state; compare alternatives only when boundaries
are materially debatable. Use review breadth and roughly 400 authored additions plus deletions as
signals, not caps; offer bounded subtasks or diff previews without new statuses or gates.

Tie verification to acceptance scenarios or evidence gaps under AGENTS; inspection and flow
tracing are valid evidence, reuse valid evidence, and respect test/build limits and Capa's review
gate. Include edit boundaries or recovery only when consequential. Every slice needs a coherent
checkpoint and verifiable acceptance, with dependencies and material risks accounted for.

## Approval and persistence

Present the design and slices conversationally. Ask explicit final approval and stop; answering a
design question is not approval. Read [the plan format](references/plan-format.md) for schema,
evidence contract, statuses and scoped-folder rules; preserve identity, locating context, original
wording and decisions. Companions must not become competing scope/progress mirrors. After
approval persist one `PLAN.md` with slices `pending` and one next action, returning its location
to the execution owner; execution, review, acceptance, delivery and memory stay outside.
