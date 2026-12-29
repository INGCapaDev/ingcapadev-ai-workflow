# Antigravity Integration

Portable Capa integration for Google Antigravity Desktop and CLI. Dotfiles remain the single
source of truth: Antigravity reads the same shared baseline and skills as OpenCode, plus the thin
Antigravity-specific layer in this directory.

## Files and deployment

| Path here | Antigravity target | Purpose |
| --- | --- | --- |
| `GEMINI.md` | `~/.gemini/GEMINI.md` | Thin Antigravity-only layer over the shared baseline |
| `agents/capa.md` | `~/.gemini/config/agents/capa.md` | Primary Capa orchestrator |
| `agents/capa-worker.md` | `~/.gemini/config/agents/capa-worker.md` | Bounded implementation worker |
| `agents/capa-ui.md` | `~/.gemini/config/agents/capa-ui.md` | Bounded UI worker |
| `agents/capa-reviewer.md` | `~/.gemini/config/agents/capa-reviewer.md` | Read-only independent reviewer |
| `agents/sub-verify.md` | `~/.gemini/config/agents/sub-verify.md` | Read-only evidence checker |
| `mcp_config.example.json` | `~/.gemini/config/mcp_config.json` | Private MCP template; copy and keep the real file out of Git |

Shared pieces owned outside this directory:

- [`../../AGENTS.md`](../../AGENTS.md) is symlinked to `~/.gemini/AGENTS.md`, so Antigravity and
  OpenCode share one baseline. Antigravity loads every rule it finds: do not keep an old
  hand-written `~/.gemini/GEMINI.md` beside this link.
- Shared public skills from `../../skills/` are linked at `~/.gemini/config/skills`. Its canonical
  target is this checkout's `opencode/skills`, whose sibling `prompts/` supplies report and
  execution references such as `prompts/capa/references/*.md`; resolve those locators from that
  canonical shared root, not the lexical link path. Do not copy or duplicate shared skills or
  prompts.

Deploy these paths as symlinks through Environment Manager in the Dotfiles architecture, keeping
unmanaged files intact. Link individual files or shared skill directories, never the whole
`~/.gemini` tree or directories that hold credentials, sessions or mutable state. Create
`mcp_config.json` as a private local copy or merge it during deployment; never symlink a
populated secret file into the repository.

## Quick start

### Antigravity Desktop

1. Ensure the links and private `mcp_config.json` are in place.
2. Open the project, select `capa` in the chat agent selector, and choose a model or
   Orchestrator mode. Desktop agent selection is manual; no default-agent launch setting is
   documented.
3. Describe the task; Capa routes skills, native subagents and, when approved, cross-harness
   delegation.

### Antigravity CLI

```sh
agy --agent capa
agy --agent capa --output-format json --print-timeout 15m -p="<task>"
agy --conversation <conversation_id> --agent capa --output-format json --print-timeout 15m -p="<correction>"
agy agents
```

Use `--agent capa` for interactive or headless runs; keep `-p="<task>"` last with JSON output
when inspecting `.status`, `.response`, `.error` and `.conversation_id`. Resume a CLI
conversation with `--conversation <conversation_id>` and the same agent; Desktop and CLI
sessions do not transfer. Use `/agents` in the TUI to inspect or switch agents. Switching
agents mid-conversation forks the conversation; start a fresh session if a newly added custom
agent is not listed.

## Orchestration and subagents

- `capa` uses `model: inherit`, so the conversation model or Antigravity Orchestrator selection
  controls the primary route; do not pin provider/model strings. Custom agents use only the
  Antigravity tiers declared in their agent files.
- `capa` routes work and gates; the shared [`skills/orchestration/SKILL.md`](../../skills/orchestration/SKILL.md)
  owns delegation, correction, findings and integration procedure. `capa-worker` and `capa-ui`
  handle bounded implementation, `capa-reviewer` reviews one frozen read-only axis, and
  `sub-verify` gathers evidence on request.
- Prefer the native `research` subagent for read-only discovery and `browser` for real UI
  checks before custom tooling. Native subagents run in the background with isolated context;
  keep one writer per surface and require approval for parallel writes.

## Engram and Context7 MCP

Copy `mcp_config.example.json` to `~/.gemini/config/mcp_config.json`; Desktop and CLI share that
file. Engram runs `engram mcp --tools=agent`, and Context7 uses the remote endpoint
`https://mcp.context7.com/mcp`. Add Context7 authentication locally (header or OAuth flow) and
never commit the populated file. If `engram` is not on the GUI application's PATH, use a local
absolute path in the private copy. The memory policy lives only in the shared `AGENTS.md`; keep
`GEMINI.md` free of duplicate memory protocol. If you run `engram setup antigravity-cli`,
inspect its diff so it does not overwrite managed links or inject one.

## Cross-harness delegation

Cross-harness dispatch is opt-in, depth 1 and never recursive; native subagents and Orchestrator
remain the default. Load the
[`cross-harness-delegation`](../../skills/cross-harness-delegation/SKILL.md) skill before
calling the other harness; it owns roles, route resolution from actual effective configuration,
session continuity, explicit announced fallback, timeouts, worktree ownership and result
interpretation. The [`model-profiles`](../../skills/model-profiles/SKILL.md) skill manages
OpenCode profile inspection and changes.

## Known limits

- **Agent selection:** the CLI supports `--agent capa` and `/agents`; Desktop requires selecting
  `capa` manually in the agent selector.
- **Model routing:** Antigravity configures models by tier per custom agent, not provider/model
  strings; available models and quotas depend on the plan. Check quota before parallel
  delegation.
- **Orchestrator coexistence:** using a custom Capa primary agent with Orchestrator mode is not a
  documented combined contract; `model: inherit` avoids pinning, but verify behavior on your
  Antigravity version.
- **Sessions and surfaces:** Desktop and CLI share customization (`~/.gemini/config`, `AGENTS.md`,
  `GEMINI.md`, MCP) but conversation sessions do not transfer between surfaces; CLI
  conversations resume only with `--conversation <conversation_id>`.
- **Permissions:** `tools` allowlists and `commandExecutionPolicy: sandbox` narrow reviewer and
  checker behavior; Antigravity hooks are fail-open and are not a security gate. Shell commands
  remain trusted execution, so review them before approving.
- **Memory capture:** OpenCode's Engram plugin has no Antigravity equivalent; persistence relies
  on the agent following the shared Engram policy, so saves are explicit.
- **Credentials:** keep `mcp_config.json`, tokens, `settings.json` and session state private;
  never symlink `~/.gemini`.
