---
name: improve-ai
description: "Run /improve-ai read-only retrospectives and propose evidence-backed workflow improvements."
---

# Improve AI Retrospective

Read-only retrospective owned by Capa: `/improve-ai` and equivalent requests never change code,
prompts, skills, plans, commits or Engram. Inspect session evidence or supplied focus, separating
observation, interpretation and uncertainty; missing history stays missing and repository facts
corroborate but never reconstruct. Work directly, or use one fresh native `explore` per bounded
read-only assignment.

## Owner and smallest correction

Group repeated symptoms by root cause and owner; test whether guidance is missing, unclear,
undiscoverable or unfollowed, and fix the most deterministic owner first:

- implementation bugs -> code and verification; detectable mechanical violations -> existing
  lint, types, tests or a focused deterministic check before prompt prose;
- missing conventions -> owning quality guidance; silent API choices -> planning/design; workflow
  friction -> owning workflow, prompt, config or tool; undiscoverable knowledge -> pointer;
- isolated mistakes with adequate guidance, fixed issues or thin evidence -> correction or nothing.

Keep changes project-local unless cross-project evidence or explicit scope direction supports
shared guidance; evidence supports proposals, not permission. Judge benefit by useful results,
correction churn, latency and review burden, not prompt size or call counts.

## Propose, then route

Report inline: evidence, cause and uncertainty, owner and smallest change, expected benefit,
tradeoff or validation need; no-change is valid. Ask only unresolved material questions, then
stop. Selection authorizes nothing: obtain selection and explicit implementation authorization,
or stop at the proposal. Authorized small corrections proceed directly with focused validation;
substantial changes or unresolved design invoke `skills/planning/SKILL.md`. Implementation
permission never authorizes commits, delivery or scope expansion.
