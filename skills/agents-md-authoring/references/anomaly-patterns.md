# Anomaly & OpenCode Reference Patterns

Empirical baseline distilled from Anomaly's public repositories (`anomalyco/opencode`, `anomalyco/blood`, `kitlangton/skills`) and OpenCode V2 documentation.

## 1. `anomalyco/opencode` (Root `AGENTS.md` — 161 lines / 1,893 tokens)
- **Nested loading over monoliths:** 1 root `AGENTS.md` + 11 nested `AGENTS.md` files (`packages/app`, `packages/core/src/tool`, `packages/desktop`, `packages/schema`, etc.) loaded dynamically only when touching that directory.
- **Iteration vs. pre-PR commands:** Explicitly tells agents NOT to run `cargo check`, `clippy`, or `bun typecheck` on every micro-edit—run them once before opening a PR.
- **Environment landmines:** Calls out non-obvious traps (`dev` is default branch, `do-not-run-tests-from-root`, `cd packages/desktop` instead of `--manifest-path`).
- **Single-sentence dependency graph:** Encodes package boundaries in one line (`Schema -> Core/Protocol -> Server`; `Client` only depends on `Schema` and `Protocol`).
- **Runtime invariants:** Documents behavioral contracts the type system cannot verify.
- **Anti-abstraction rule:** Forbids premature single-use helper extraction and speculative edge-case handling without stating concrete failure modes.
- **Good / Bad pairs:** Replaces prose style guides with compact 1-line rules + Good/Bad code blocks.
- **1-line skill pointers:** Offloads long workflows to `.opencode/skills/pull-request`, `.opencode/skills/unit-tests`, and `.opencode/skills/tui-tests`.

## 2. `anomalyco/blood` (Deterministic Verification Over Prose)
- **Fast binary feedback:** Prioritizes second-level compiler, type, ownership, and affected-test feedback loops over longer prompts.
- **Linter for AI failure modes:** Catches public functions only reachable from tests (new code tested in isolation but never wired into the app).
- **Agent evals:** Requires automated evals whenever syntax or error diagnostics change.
- **Priority order for recurring mistakes:** (1) compiler/linter/script, (2) codebase cleanup, (3) harness permission, (4) one line in `AGENTS.md`.

## 3. `kitlangton/skills` (Skill vs. CLI Boundary)
- **Use a `SKILL.md` (<500 lines):** To pin rapidly evolving library APIs (`effect` for Effect v4) or teach an agent how to operate a local inspection tool (`scrawl`, `motel`).
- **Use a CLI instead of a prompt:** For deterministic workflows and secret boundaries (`stack` for stacked PRs, `2password` so agents use 1Password secrets without reading raw values).

## 4. OpenCode V2 Guardrails
- **Permissions beat persuasion:** Hard blocks (`edit: deny`, shell allowlists) belong in `opencode.jsonc`, not in `AGENTS.md`.
- **Cost of bloat:** Empirical benchmarks (ETH Zurich, Feb 2026) show LLM-generated context files slightly reduce task success (~3%) while increasing token cost by ~20%. Keep root instructions lean and human-authored.
