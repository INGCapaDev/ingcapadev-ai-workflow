---
name: planning
description: "Plan material changes, catch up on existing work read-only or compare proposed groupings with /reslice."
---

# Planning

For a status or catch-up request, reconcile the latest decisions and relevant plan with
the actual diff and available checks. Distinguish accepted, implemented, unverified and
blocked outcomes. Give the next action or decision and stop without edits or resumption.

Turn a request into an agreed design and a proportionate work breakdown. Planning input
authorizes read-only investigation and a proposal. Persisting `PLAN.md` needs explicit final
approval; implementation needs separate execution authorization. Capa owns execution.

For `/reslice` or an explicit comparison of an existing proposal's grouping, follow
[read-only regrouping](references/reslice.md) instead of the persistence path.

## 1. Gather facts and constraints

Inspect enough of the repository to explain the requested behavior, owner, contracts, reusable
patterns, examples and checks. Follow project instructions and established decisions. Small,
understood work gets small context and a small proposal.

Before proposing custom integration, check installed or native capabilities. If an upgrade is
needed, compare migration cost with custom maintenance and ask the human; neither is the default.

Separate verified **facts**, **established decisions** (follow unless contradicted) and
**material choices** (human decision). Load only task-critical references; broad quality judgment
belongs to reviewers. If evidence contradicts the approach, explain it and suggest an alternative.

**Done when:** current behavior and constraints are evidenced, and remaining uncertainty is
classified as investigable facts or material choices.

## 2. Resolve material choices

Use evidence and project decisions first. For a consequential choice whose prerequisites are
settled, state alternatives, tradeoffs and a recommendation, then pause for the answer. Defer
dependent questions. Agree on meaningful APIs (including internal callers), domain models,
ownership and structure before coding; decide routine naming, helpers, extraction and layout
within those boundaries.

Before asking, test the question: can evidence answer it, does a project decision already cover
it, and would different answers materially change the solution? If not, use engineering judgment
within the agreed design. Keep an unanswered material choice visible instead of burying it in a
task assumption.

**Done when:** one coherent design is agreed, with no material unanswered choice hidden as a task
assumption.

## 3. State the design

Summarize intended behavior, scope, overall acceptance, material choices and rationale,
interactions, contracts and compatibility. Explain how it uses existing owners and patterns by
reference rather than copying them. Resolve new material questions before proposing slices.

## 4. Design tracer-bullet slices

Prefer a small number of independently useful outcomes with coherent supporting changes. Split
unrelated outcomes when that eases review; group changes that share a contract or dependency.
Explain real dependencies, remaining work and why a split would leave an invalid state. Compare
alternatives only when boundaries are materially debatable.

Use review breadth and roughly 400 authored additions plus deletions as signals, not targets or
caps. For work too broad for natural review, offer bounded subtasks or intermediate diff previews
without new statuses or acceptance gates.

Tie verification to acceptance scenarios or evidence gaps under AGENTS. Inspection and flow
tracing are valid evidence; reuse valid evidence and respect test/build limits and Capa's review
gate. Include edit boundaries or recovery only when consequential. Every slice needs a coherent
checkpoint and verifiable acceptance.

**Done when:** every slice has a clear outcome, coherent supporting changes, a valid checkpoint
and verifiable acceptance, with dependencies and material risks accounted for.

## 5. Obtain final approval, then persist

Present the design and proposed slices conversationally so the human can correct
misunderstandings. Ask for explicit final approval and stop; answering a design question is not
approval.

Read [the plan format](references/plan-format.md) for its schema, evidence contract, statuses and
scoped-folder rules. Preserve identity, locating context, original wording and decisions.
Companions must not become competing scope or progress mirrors.

After approval, persist one `PLAN.md` with slices `pending` and one next action, then return its
location and next action to the execution owner. Execution, review, acceptance, delivery and
memory orchestration remain outside this skill.
