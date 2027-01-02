---
name: pr
description: "Prepare a PR draft, publish with explicit approval, or monitor requested checks and reviews."
metadata:
  credits:
    skill: show-me
    author: Dex Horthy
    organisation: Humanlayer
    url: "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md"
---

# Pull Request

Keep one logical change. Check repository contribution rules, template, base, head and full
attributable diff; follow local commit conventions for the title. Run relevant package checks and
gates; show behavioral evidence, gaps, risk and recovery. Follow the repo template first; otherwise
use this format:

```markdown
## Summary

<diagram, diff-sketch, or tree>

## Evidence

- **Before:** <screenshot/output/failing test run>
  **After:** <screenshot/output/passing test run>

## Merge Danger

**Door:** <one-way or two-way>

<optional: description>

**Blast Radius:** <one-word description>

<likely consequences and how to roll back or repair>
```

When briefing an existing PR or branch before review or merge, open with a one-screen brief:
clickable PR link (or branch and base ref when no PR exists yet), change size and touched areas,
minimal call-path or flow visual, concrete verification proof and merge risk, scannable before
diving into hunks.

Keep prose brief; use the project's domain language and `GLOSSARY.md` when present.

- **Summary:** pick the smallest view that makes the key point clear: pseudocode for logic, call
  tree for runtime flow, component tree for UI, file tree for layout/refactors, Mermaid for
  interaction/data flow, or `diff` when shape already exists. Show the whole block when most is new,
  omitted context hides ownership/order, or a target shape helps. Place visuals beside supporting
  text with only needed calls, files, props and states.
- **Evidence:** concrete proof the change works, showing before and after. Visual changes get
  S-tier screenshots when the environment supports them; execution evidence is A-tier, with exact
  test results or console output and the failing-to-passing transition in pseudocode.
- **Merge Danger:** two-way doors are cheap to roll back; destructive or hard-to-reverse changes
  are one-way doors. Blast radius is potential impact or scope, such as layout shift, consumer
  breakage or mobile responsiveness.

Preparation returns a draft. Publishing (including opening a draft PR), pushing, monitoring and
merging each require explicit authorization. For requested monitoring, inspect checks and review
feedback on the current head until the agreed stopping point; report blockers and stale results.
Never bypass protections or infer permission to fix, rerun or merge.
