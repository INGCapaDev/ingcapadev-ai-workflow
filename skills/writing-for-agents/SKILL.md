---
name: writing-for-agents
description: "Author agent-facing skills, AGENTS.md, prompts and docs with context pointers and minimal duplication."
---

# Writing for Agents

Reference for any document an agent consumes: skills, `AGENTS.md`/`CLAUDE.md`, and docs reached
by pointer. Packaging differs; levers do not. The agent runs the same _process_ each time, not
the same output. Skills: read [`SKILL-MECHANICS.md`](SKILL-MECHANICS.md) for frontmatter and invocation.

## Checklist

- **Pointers encode reach.** A context pointer names out-of-context material and the condition
  to reach it. Wording, not target, decides reach; a must-have behind a weak pointer is a
  variance bug. Sharpen the wording first; inline only if sharpening fails.
- **Pointer lines.** State what the material is and the branches that trigger it; front-load the
  leading word; one trigger per branch (collapse synonyms); cut identity the body carries.
  Always-loaded lines cost every turn and earn the hardest pruning.
- **Budget the two loads.** Context load is always-loaded material (AGENTS lines, skill
  descriptions); cognitive load is the human's index of docs. A pointer escapes context load at
  one line's cost; material with no pointer rides cognitive load.
- **Respect the hierarchy.** In-file steps are primary; in-file reference is consulted on
  demand; disclosed reference lives behind a pointer. **Progressive disclosure** keeps the top
  legible: inline what every branch needs, disclose what only some branches reach. In-file
  reference that buries steps makes attention a coin-flip.
- **Co-locate and prune sprawl.** Put each concept's definition, rules and caveats under one
  heading; keep each meaning in one source of truth (duplication drifts). A document too long
  even with live lines has sprawl: disclose reference or split by branch/sequence so each path
  carries only its needs.
- **End steps on criteria.** A completion criterion tells done from not-done. Vague bounds
  invite premature completion, pulled by visible later steps; sharpen the bound first, and hide
  later steps only across a context boundary if it stays fuzzy. Demand drives legwork: "every
  modified model accounted for" beats "produce a change list" and binds flat reference.
- **Split only when it earns its cost.** Split by sequence to keep later steps out of view;
  beware merging sequences exposes them. Split by invocation only for a distinct leading word or
  a skill another skill must reach.
- **Use leading words.** A familiar concept (_lesson_, _fog of war_, _tracer bullets_) repeats as a
  token, accumulating definition and recruiting priors; coined words cost that definition. It
  anchors body execution and pointer invocation when shared across prompts, docs and code.
- **Prompt the positive.** Negation drags the forbidden behavior into context and makes it more
  available. State the target ("write one-line comments"); keep a prohibition only as a hard
  guardrail paired with the positive target.
- **Prune no-ops.** A line the model already obeys by default pays load to say nothing. Test
  behavior against the default; when it fails, delete the sentence rather than trim words. A
  leading word too weak to beat the default needs a stronger word, not a new technique.
- **Respect the environment.** Scripts, config, layout and `--help` output are lookups; a doc
  restating them is a cache that earns its load only when the lookup is expensive. Cache
  unwritten conventions, reasons behind choices and gotchas no config confesses; leave one-file,
  one-command lookups to the environment. Shorter documents stay relevant; unpruned docs gather
  stale sediment.

## Good vs Bad

| Good | Bad |
| --- | --- |
| `Fast, deterministic, low-overhead loop` -> `_tight_ loop` | Triad spelled out at three sites |
| `Inline what every branch needs; disclose the rare branch` | 50 lines of shared preface before steps |
| `Every modified model accounted for` | `produce a change list` |
| `Write one-line comments` | `Don't write verbose comments` |
| `Read SKILL-MECHANICS.md for invocation choices` | Restating invocation mechanics in this skill |
