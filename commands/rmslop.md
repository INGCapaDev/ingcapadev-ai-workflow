---
description: Remove AI-generated code slop from the current branch diff
agent: ingcapa-dev-orchestrator
---

Inspect the current branch diff against the base branch and remove AI-generated slop
introduced on this branch: comments a human would not add, defensive checks or
`try`/`catch` on already-validated paths, `any` casts that bypass types, style
inconsistent with nearby code, and unnecessary emoji. Preserve behavior and unrelated
changes.

End with a 1-3 sentence summary of what changed.

Base ref or scope: $ARGUMENTS
