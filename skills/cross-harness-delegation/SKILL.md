---
name: cross-harness-delegation
description: "Delegate between Antigravity and OpenCode when native subagents fall short; routes, continuity, fallback, guards."
---

# Cross-Harness Delegation

Native subagents stay default; human approval covers capability and boundaries first. Send only
approved task-local context (route, role, decisions, permissions, timeout); parent owns integration and Engram.

- **Routes:** resolve roles from effective config, not assumed names. `capa-worker` implements;
  `capa-reviewer` gives fresh read-only review; `ingcapa-dev-orchestrator` gives second opinion/
  read-only evidence (never delegates). Antigravity `capa` inherits conversation model or
  Orchestrator choice; custom agents use declared tiers; never pin model strings.
  Reviewers/evidence stay read-only on frozen candidates; approvals scoped only.

**Antigravity → OpenCode** from the target workspace:

```sh
opencode run --agent <agent> --format json "<bounded task>"
opencode run --agent <agent> --session <sessionID> --format json "<task or correction>"
```

Windows: use `opencode.cmd run ...` on `PATH` or bundled `opencode.exe` by full path; close
stdin (`< NUL` / `stdin=DEVNULL`). `--format json` emits NDJSON; check per-record success/tool
errors and capture `sessionID` from the successful record.

**OpenCode → Antigravity** routes to primary `capa` from the target workspace:

```sh
agy --agent capa --output-format json --print-timeout 15m -p="<bounded task>"
agy --conversation <conversation_id> --agent capa --output-format json --print-timeout <duration> -p="<correction>"
```

Keep `-p` last with `--output-format json`, bound timeout, inspect `.status`, `.response`, `.error`,
`.conversation_id`; desktop/CLI never transfer; advisory read-only; Antigravity keeps its permission mode.

- **Continuity:** one deliverable per fresh session; resume a closed external session only for
  direct corrections on that exact deliverable, with matching ownership, workspace, role and route.
  Capture `sessionID`/`conversation_id` only from success. Validate identity and scope, never widen
  permissions silently, keep reviewers fresh per axis without writer session/reasoning.
  Stale/unsuccessful identity: don't resume; disclose loss; recover only if authorized.
- **Depth limit 1:** delegated runs may use own native subagents if allowed, never the
  originating or another external harness. Set `CAPA_DELEGATION_DEPTH=1` when supported and
  state the restriction; depth >= 1 uses native tools only or returns `blocked`; no loops. One
  external writer per edit surface; timeout/quota stops launches, terminates lingering processes,
  preserves partial output and reports.
- **Quota fallback:** explicit, announced, pre-approved. Use `scripts/profile.ps1` via
  `model-profiles` to inspect profiles and routes without dumping private config; pick an
  adequate profile, never fixed names. When a provider hits quota, never silently downgrade
  visual/UI, creative or critical frontier review tasks to a weaker tier: announce the limit, keep
  capability matched via a pre-approved equivalent route, or return `blocked`. Never edit
  profiles/config during dispatch; an authorized switch follows announcement and a `list` check.
  Report failure/profile/routes.
- **Verify results:** exit codes, even 0, prove nothing. Inspect Antigravity `.status == "SUCCESS"`,
  `.error`, `.response` (soft denials exit 0) and OpenCode NDJSON per-record success/tool errors.
  Verify claimed files, diffs, checks and acceptance at the boundary; outcomes `completed | partial
  | blocked | failed | unsupported` stay separate from verdict, severity and acceptance.
