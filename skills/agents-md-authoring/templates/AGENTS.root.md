# Project Instructions

## Environment & Commands
- Default branch: `<main | dev>`. Base branches and diffs against `origin/<branch>`.
- Package manager: `<bun | pnpm | uv | cargo | go>` (never mix).
- Targeted verification (during iteration): `<fast single-file test/lint command>`
- Full verification (run once before PR, not on every micro-edit): `<full typecheck + lint + test command>`
- Known landmines:
  - `<e.g., Do not run tests from repo root; run from the target package directory>`

## Architecture & Invariants
- Dependency direction: `<e.g., schema -> core -> server; client -> schema only>`
- `<Runtime invariant the compiler cannot enforce, stated in 1 sentence>`

## Code Discipline
- Do not extract single-use helpers preemptively. Inline logic at the call site unless reused, hiding a genuinely complex boundary, or given a clear independent name that improves the caller.
- Explain concrete failure modes before adding speculative edge-case handling.
- Prefer early returns over nested `else` blocks.

## Good / Bad Patterns
```ts
// Good: <short example of preferred repo pattern>

// Bad: <short example of common AI antipattern in this repo>
```

## Workflows (Load Skill First)
- Pull requests: `@pull-request` (or `.opencode/skills/pull-request`)
- Testing: `@testing` (or `.opencode/skills/unit-tests`)
