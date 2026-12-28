---
name: review
description: Review an identified change independently on request or for consequential correctness risks.
---

# Review

Standalone review is read-only. Identify the baseline, candidate and requested behavior.
Include relevant staged, unstaged and new files. Exclude unrelated work explicitly.
Use immutable refs when available. Otherwise capture the diff and new-file identities and
compare again before accepting findings. Invalidate stale conclusions on drift.

Give a fresh capa-reviewer the scope, acceptance cases, diff or readable source locations,
and evidence gaps. It cannot run shell commands. Include the relevant patch when needed.
Do not feed it the author's verdict. Keep a large patch scoped by behavior and disclose omissions.
If unavailable, perform direct review and label the lack of independence.

Check findings against callers and observed behavior. Prioritize concrete failures over taste.
Report severity, location, trigger and impact, then remaining uncertainty. No fixes during a
standalone review. In authorized implementation, send confirmed defects to the original writer,
recheck the changed candidate and escalate unresolved risks instead of looping for consensus.
