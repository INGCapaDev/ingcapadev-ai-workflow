---
name: cross-harness-delegation
description: "Delegate tasks between Antigravity and OpenCode when native subagents fall short; routes, continuity, fallback, guardrails."
---

# Cross-Harness Delegation

Delegate only when native subagents cannot supply needed model, context, capacity or
independence; they stay default. This skill owns dispatch, routes, continuity, fallback and
safeguards; Capa owns design/decisions/integration.

## Dispatch

Delegation is opt-in: human approval covers capability/boundaries before first use; then Capa
dispatches within policy without per-task dialog. Confirm one bounded verifiable assignment,
real route value, known workspace/worktree ownership/authorization, fitting timeout/stopping
condition.

Send only approved task-local context; never secrets, credentials, unrelated private files or
whole conversation. Each dispatch supplies harness/agent/route, role, objective/requirements or
verbatim request, decisions, constraints, acceptance, workspace/worktree and edit surface,
explicit permission scope (read-only or authorized writes), timeout/cancellation, expected
report/verification boundary/result. Resolve sibling report contracts such as
`prompts/capa/references/specialist-reports.md` from canonical shared root (parent of resolved
installed `skills/`), not lexical alias; isolate writes.

## Routes and roles

Resolve roles from actual effective configuration, not assumed model/profile names. Inspect
effective routes before broad discovery/dispatch; `model-profiles` owns profiles and makes no
changes during dispatch. Antigravity `capa` inherits conversation model or Orchestrator choice;
custom agents use declared tiers. Never pin provider/model strings.

| Role | OpenCode agent |
| --- | --- |
| Implementation | `capa-worker` |
| Independent review, fresh read-only | `capa-reviewer` |
| Read-only evidence check on request/approval | `sub-verify` |
| UI / visual fidelity | `capa-ui` |
| Architecture/second opinion | `ingcapa-dev-orchestrator` |

### Antigravity → OpenCode

From target workspace:

```sh
opencode run --agent <agent> --format json "<bounded task>"
```

Windows: use `opencode.cmd run ...` on `PATH` or the bundled `opencode.exe` by full path; close
stdin (`< NUL` / `stdin=DEVNULL`). `--format json` emits NDJSON; check each record's success/tool
errors and capture `sessionID` from the successful record in that stream. Continue same
agent/session with JSON and task/correction:

```sh
opencode run --agent <agent> --session <sessionID> --format json "<task or correction>"
```

Reviewers/evidence use frozen candidate or exact evidence instructions, read-only;
`ingcapa-dev-orchestrator` forbids delegation. Scoped approvals only; no permission-bypass or
forced auto-approval.

### OpenCode → Antigravity

Route to primary `capa` from target workspace:

```sh
agy --agent capa --output-format json --print-timeout 15m -p="<bounded task>"
```

Keep `-p` value last with `--output-format json`; inspect `.status`, `.response`, `.error`,
`.conversation_id`; timeout to task, not unbounded. Continue same CLI agent:

```sh
agy --conversation <conversation_id> --agent capa --output-format json --print-timeout <duration> -p="<correction>"
```

Desktop/CLI sessions never transfer; mark read-only advisory prompts. Antigravity keeps its
permission mode; no permission-bypass flags.

## Continuity and limits

Reuse a session only for correction/follow-up bound to same task, ownership, workspace, role and
route. Capture `sessionID`/`conversation_id` only from successful response (OpenCode successful
NDJSON record; Antigravity successful envelope), never failed/timed-out/stale run. Validate
identity and per-dispatch scope; never widen permission scope silently—explicit authorization
required. Reviewers fresh per axis, never inheriting another axis, writer session/reasoning.
Missing/stale/mismatched/unsuccessful identity: don't resume; disclose lost context and, only if
authorized, recover in new session with minimal approved context (objective,
requirements/decisions, scope, acceptance, checks); never whole conversation/secrets; report
loss/recovery.

**Depth limit 1.** Delegated run may use own native subagents if allowed, never originating or
another external harness. Set `CAPA_DELEGATION_DEPTH=1` when supported and state prompt
restriction; depth >= 1 uses native tools only or returns `blocked`; no loops. One external
writer per edit surface plus justified read-only calls; timeout/quota stops launches, terminates
lingering processes, preserves partial output and reports.

Fallbacks explicit/announced; prior approval required. Use installed selector
(`scripts/profile.ps1` via `model-profiles`) to inspect profiles/effective routes without
dumping private config; choose adequate available profile, no fixed names. Never change
profiles/config during dispatch; separately authorized switch only after announcement and `list`
check. Report failure/profile/effective routes, or `blocked` if none approved; no silent fallback
or edit `profiles.json`/`opencode.json`.

## Results and safeguards

Exit codes, including 0, never prove completion. Inspect Antigravity `.status == "SUCCESS"`,
`.error`, `.response` (approval-required calls may be soft-denied with exit 0); OpenCode NDJSON
per-record success/tool errors, not generic result. Verify claimed files/diffs/checks/acceptance
at actual boundary. Outcomes: `completed` (evidence), `partial` (missing proof/scope), `blocked`
(decision/access/dependency), `failed` (contradicted/errored), `unsupported` (route/capability
unavailable); operational state independent of review verdict/severity/human acceptance.

Native subagents first; explicit read-only or authorized writes isolated in worktree preserving
ownership; bounded timeouts/concurrency; no silent fallback, permission bypass, forced
auto-approval or quota amplification. Parent owns integration/diffs/decisions/plans/Engram;
child returns distilled result, never writes Engram/session summaries or raw logs unless asked.
