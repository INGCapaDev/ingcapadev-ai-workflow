---
name: code-quality
description: "Implementation, simplification, design corrections and Standards judgment for maintainable code."
license: MIT
---

# Code Quality

Quality bar for design corrections and Standards judgment; project instructions, conventions and agreed design govern it.

## Standards

- **Reachability:** guards, fallbacks, retries, recovery paths and error mappings serve required
  behavior and reachable failures. Preserve security, accessibility, data-loss protection,
  explicit requirements and the project error model; keep Result/error-as-value flows typed.
- **Fix the owner:** place behavior beside the state or concept it owns; repair the shared
  owner when it is the smallest correct fix.
- **Earn abstractions:** a helper, module or interface must name a concept, hide meaningful
  complexity, concentrate an invariant or own a needed boundary; keep simple logic local.
- **Material optimization:** optimize traversal, render, query or I/O only when frequency,
  cardinality, amplification or boundary cost makes it material.
- **Simplify by owner:** remove duplicate state, forwarding layers and speculative branches;
  preserve boundaries, ordering, absence and error semantics; keep unrelated cleanup separate.

## Decision Test

Before adding code or structure: **Required** (request or contract), **Untrusted** (outside a
validated boundary), **Simpler** (reduces complexity or owns a real boundary), **Material**
(cost matters now).

## Standards Judgment

Inspect every selected hunk. Flag redundant validation, impossible-state masking, shallow
wrappers, speculative flexibility, placeholder prose, duplicated utilities and dead,
unrequired, unrelated or verbose code; preserve justified checks by contract. Ground findings
in the candidate, callers and consequences; separate violations from preferences and valid
tradeoffs; no findings is valid; design alternatives remain human decisions.
