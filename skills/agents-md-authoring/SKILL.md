---
name: agents-md-authoring
description: "Create, audit, or trim root and nested AGENTS.md files using minimal Anomaly/OpenCode patterns."
---

# AGENTS.md Authoring

Write `AGENTS.md` as a dense operational contract, never as repository documentation.

## Hard Constraints
- Keep root `AGENTS.md` under **200 lines** (hard ceiling: 300 lines).
- Keep nested package `AGENTS.md` under **80 lines**.
- **Never** auto-generate repo overviews, folder trees, or tech-stack lists (agents discover these via `glob`/`grep` and manifest files).
- **Never** use ALL-CAPS override language (`STRICTLY FORBIDDEN`, `ABSOLUTE CONSTRAINT`); enforce hard blocks via harness `permissions` or linters instead.
- If a rule can be enforced by a compiler, linter, formatter, or script, move it to code—do not write prose for it.

## Workflow
1. Inspect the repository's real commands (`package.json`, `Makefile`, `Cargo.toml`, `go.mod`, CI config) and git default branch.
2. Identify only **non-discoverable facts**: environment landmines, dependency direction, runtime invariants the compiler cannot check, and top 2–3 recurring AI mistakes.
3. Start from `templates/AGENTS.root.md`.
4. Create a nested `AGENTS.md` (from `templates/AGENTS.nested.md`) **only** when a subdirectory has a different toolchain/language, distinct local commands, or package-only runtime invariants.
5. If the repository builds a CLI, SDK, compiler, or developer/agent tool, add a rule requiring automated evals or integration checks whenever syntax, CLI flags, or error diagnostics change.
6. Delete any section that has no genuine repo-specific constraint.
7. Offload multi-step procedures (PRs, releases, complex testing playbooks, recent library APIs) to dedicated `SKILL.md` files and link them with a single line.
8. Read **at most one** reference file matching the target repository shape:
   - Multi-package monorepo or mixed toolchains -> `references/ref-opencode-monorepo.md` (run `scripts/sync-references.ps1` first if not yet fetched locally)
   - General rules & Good/Bad style baseline -> `references/anomaly-patterns.md`
   Never copy repo-specific commands, package names, or branches from reference files; copy only their structure and density.

## Done Criteria
- Every line is actionable and non-obvious from reading the code alone.
- Commands clearly separate fast targeted checks (during iteration) from full checks (once before PR).
- Style preferences are expressed as 1-line rules with compact Good/Bad code blocks, never multi-paragraph prose.
- Anti-abstraction rule is kept (or tailored) so agents do not extract single-use helpers preemptively.
- Zero prose-only formatting rules already covered by the repo's linter.
