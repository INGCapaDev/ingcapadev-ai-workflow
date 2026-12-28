---
name: simplify
description: Simplify a confusing implementation or noisy diff while preserving behavior and contracts.
---

Read a real caller. Identify the invariant and its owner. Remove duplicate state, pass-through
layers and speculative branches where the contract survives. Preserve useful boundaries that
hide complexity. Keep error semantics, ordering and public compatibility explicit.
Separate unrelated cleanup. Compare before and after with the same behavioral check.
Keep the version a maintainer can most easily trace, even if slightly longer.
