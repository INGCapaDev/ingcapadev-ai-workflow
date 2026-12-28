---
name: pr
description: Draft a pull request or monitor explicitly requested checks and reviews.
---

Separate drafting, publishing, monitoring and merging. Each requires matching authorization.
Inspect the full diff against the intended base. Keep one outcome per PR. Separate mechanical
churn from behavior. Explain the problem, observable change, concrete before/after evidence,
remaining risk and recovery. Use the repository template first. For a complex change add a
small diagram when it helps the reviewer trace ownership. Show visual evidence for UI changes.

For requested monitoring prefer native watches or CI notifications. If unavailable report
the last observed state and stop. Do not promise background monitoring. Re-check the head SHA,
required checks and unresolved reviews after every push. Reproduce actionable findings.
Fix and push only within authorization. Never bypass protections or infer merge permission.
Before an authorized merge confirm the expected head, latest checks, approvals and base state.
Stop on conflicts, stale evidence, unresolved objections or missing proof.
