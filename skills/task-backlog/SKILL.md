---
name: task-backlog
description: "Optional project backlog: /todo capture, update, link, resolve, setup; reconcile linked TODOs on final acceptance."
---

# Task Backlog

Maintain a human-readable, Git-shared backlog of deferred ideas, bugs, debt, improvements and
unresolved requirements. Work in the active project, respecting its instructions and existing
backlog location/format, otherwise `TODO.md`; keep planning and execution elsewhere.

- **Intent:** `/todo` or read shows the backlog (absent: report, no files); `add`/`update` edit
  requested entries; `link` associates an existing plan; `done` resolves and reconciles remaining
  scope; `setup` follows [setup](references/setup.md), safe to rerun. Bare `/todo` is read-only;
  reading, linking and marking done authorize no implementation, plan approval or acceptance.
- **Bound and capture:** read relevant context, match by wording/links/current context, clarify
  material ambiguity before editing. Check active entries and plans for overlap; reuse existing
  items, use project plan-update authorization for active-plan scope, and never create `PLAN.md`
  from a backlog request. Edit only affected entries, preserving collaborators' edits and project
  language/format; state what remains and why with useful links. Owner/priority are optional,
  never invented. Keep small items inline in `TODO.md`; use a detail note only for extensive
  context (`todos/<domain>/<topic>.md`), a concise relative link and no invented decisions.
- **Link and resolve:** verify plan locators resolve; the plan alone owns requirements, design,
  decisions, slices, verification and progress, so preserve requirements there before removing
  them from an entry and never mirror plan state. Resolve on explicit `done` or after final human
  acceptance of a linked plan; intermediate acceptance, passing checks and implementation
  completion are not final acceptance. Remove fully resolved entries, refocus partial ones,
  retain useful completed children/links, and remove a parent only when all work resolves.
- **Cleanup and handoff:** delete a detail file only when proven obsolete, exclusively owned and
  unreferenced elsewhere; require explicit cleanup authorization, otherwise propose and wait.
  Remove only resulting empty owned folders, never the backlog file or project docs. Inspect the
  attributable diff for requested scope, preserved collaborators, remaining work and working
  links; report changed entries/files, retained context or pending cleanup, and uncertainty
  without claiming runtime proof. Mention out-of-scope candidates only in a useful normal handoff;
  Git operations, external trackers and implementation stay outside backlog-write authorization.
