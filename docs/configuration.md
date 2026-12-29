# Configuration Notes

Start with the [Quick Start](../README.md#quick-start). This reference explains the public [configuration template](../opencode.example.json); it does not inspect or guarantee an existing installation's private configuration.

## Shell and Paths

Install under `~/.config/opencode`, preserving the `commands/`, `prompts/capa/`, and `skills/` paths. Keep `prompts/` and `skills/` together so their canonical targets share the installation root; Capa resolves `prompts/capa/references/*.md` from that canonical installation root, not the application cwd. `{file:./prompts/capa/...}` references are relative to the configuration file. Copy whole skill directories, including nested references and companion files.

The example uses `C:/Program Files/Git/bin/bash.exe`. On Windows, use Git Bash from Git for Windows, not the `bash.exe` WSL launcher. On Linux/macOS, select your installed Bash executable, such as `/bin/bash`.

Replace the `YOUR_USERNAME` and `C:/path/to/opencode` permission-path placeholders with intentional locations. Preserve the agent IDs, task allowlist, and reviewer restrictions when merging. Global and project configuration can combine; review your effective setup rather than treating the example as an access-control guarantee.

## Agents and roles

`ingcapa-dev-orchestrator` coordinates the work, keeps material decisions with you and
delegates bounded tasks to the other two Capa roles:

- `capa-worker` implements scoped code changes and corrections.
- `capa-reviewer` is dispatched only through the `review` skill on explicit request or approved
  recommendation, using one fresh read-only session per requested axis.
- Native `explore` investigates read-only, while `general` handles bounded operational work
  within its permissions.
- Use `swarm` for independent research when competing evidence could change a decision.
  Native independent read-only work may run in parallel; research does not authorize parallel
  writes and one writer remains the default.

Capa keeps routing and gates in its primary prompt; the shared `skills/orchestration/SKILL.md` owns delegation, correction, authorized review findings and integration procedure. Prefer delegation for broad discovery and substantive work when it is worth the handoff; cheap work stays direct and trivial work loads no orchestration procedure. Approved plan lifecycles live in `prompts/capa/references/planned-execution.md`.

OpenCode's native `Build`, `Plan`, `Explore` and `General` agents keep their own prompts.
Capa custom prompts define its roles; switching model profiles changes only managed agent
routes.

## Agent upgrade

Back up the local setup. Replace `sub-review-standards` and `sub-review-plan` and their
delegation entries with `capa-reviewer` from the example. Retire the two old review prompts.
Update prompts, skills (including `swarm` and `orchestration`), profiles and agent rules together. Add the
`general` allowance and remove old global verification wildcards. Preserve unrelated local
agents and settings. Compare `list` and the effective agents before delegating. To roll back,
restore the matching set together; `sync` changes models only.

On [OpenCode 2.6.7](https://github.com/anomalyco/opencode/tree/v2.6.7/packages/core/src),
`session/model-request.ts` and `plugin/optimize.ts` make a custom `system` replace the
provider base and skip model optimization. Only Capa roles use custom prompts to enforce
their assignments. Build, Plan, Explore and General retain their upstream prompts.
The same reviewer runs in separate fresh sessions against one frozen input when both axes
are requested.

For new children `tool/plugin/subagent.ts` uses an explicit override, configured agent
model, then parent model in that order. Reserve overrides for explicit model requests.
An existing child can retain its previous model; start fresh after routing changes.
`tool/plugin/codemode-agents.ts` gates `agent`, `agent.start` and `llm` behind
`codemode_agents`. Both child launch paths check the `subagent` permission. `llm` is
tool-free and can inherit the parent model. Capa requires no experimental flags or plugin.

## Model profiles

Use PowerShell 7+ and a UTF-8 `opencode.json` beside the installed `scripts/` directory.
The selector reads that file, not `opencode.jsonc` or the merged configuration of a running
session. For a custom configuration root, change `$root` below. Invoke the installed path,
not the checkout path, when only `scripts/` is linked.

```powershell
$root = "$HOME/.config/opencode"
$selector = Join-Path $root 'scripts/profile.ps1'
pwsh -NoProfile -File $selector list
```

`list` compares local models with `active` in [`scripts/profiles.json`](../scripts/profiles.json)
without writing. That manifest and the effective configuration define each profile's model
assignments; the example starts with `mixed`. Authenticate for the models you intend to use.

**Choose a profile** by name, for example `pwsh -NoProfile -File $selector go`. This sets
`active` and applies the models locally. To share that choice, version the manifest in your
own checkout, not your private configuration. The script does not run Git.

**Follow a shared choice** after pulling changes or installing on another computer:

```powershell
pwsh -NoProfile -File $selector list
pwsh -NoProfile -File $selector sync
pwsh -NoProfile -File $selector list
```

`sync` applies the existing selection without changing the manifest. It replaces local model
overrides for managed agents only. Extra agents, permissions, MCP and plugins stay local.
When models already match, the selector skips the config write and reload. A reload warning
does not undo a successful write; check `list` and use `/reload` if needed.

If validation fails, check that every profile names the same agents and each exists in
`opencode.json`. For older installations, remove `capa-ui` and `sub-verify` agent entries, prompts
and delegation allowances; the roster is `ingcapa-dev-orchestrator`, `capa-worker` and
`capa-reviewer`.
If a config write fails after switching, the selector attempts to restore the previous
manifest. After interruption or rollback failure, inspect `list` and the manifest diff before
choosing whether to `sync` or reselect a profile. Never publish private config or credentials.

## Optional Integrations

The [optional backlog](../README.md#optional-project-backlog) is a local Markdown capability, not an MCP integration. Install [`commands/todo.md`](../commands/todo.md) and the complete [`skills/task-backlog/`](../skills/task-backlog/) directory together under `~/.config/opencode`, with Capa prompts/references from the same revision. Preserve existing command/skill overrides and permissions; no provider, MCP, plugin, or backlog-specific configuration is needed. Backlog files belong to the consuming project, not the installation directory.

- **Antigravity:** the optional Desktop and CLI adapter is documented in [`integrations/antigravity/README.md`](../integrations/antigravity/README.md).
- **Engram:** install it separately so the example's `engram mcp --tools=agent` command is available.
- **Context7:** configure the remote MCP entry's API key.
- **Subagent statusline:** [`opencode-subagent-statusline`](https://github.com/Joaquinvesapa/sub-agent-statusline) is an optional terminal plugin that surfaces subagent session state. OpenCode 2 configures terminal plugins in `cli.json`, where `tui.json` plugin entries are not read; 2.x releases do not load on OpenCode 1, which needs `opencode-subagent-statusline@1.3.1` (or `@legacy`) in `tui.json`. It requires Node 22.13 or newer. Do not install it with `opencode plugin add`: that command registers a server plugin in `opencode.json`, where a terminal-only package fails. Restart OpenCode after editing the configuration.

To disable unused MCP servers, merge the relevant overrides into your configuration:

```json
{
  "mcp": {
    "context7": { "enabled": false },
    "engram": { "enabled": false }
  }
}
```

If you already use a memory adapter, reconcile its behavior with [AGENTS.md's memory policy](../AGENTS.md#engram-persistent-memory). Capa owns semantic saves and delegated outcomes wait for human acceptance; adapters must not inject a competing policy. Personal plugins are not part of this repository's public core install, and copying the template does not reconfigure an existing adapter.

## Permission Boundaries

Shell defaults to `ask` with exceptions for inspection, search and tool versions.
For trusted projects, review the script, hooks, dependencies and side effects first.
Merge only the exact approved commands into that project's `.opencode/opencode.json`.
For example, for a repository with a reviewed Node regression check:

```json
{
  "permissions": [
    { "action": "shell", "resource": "node --test test/checkout.test.mjs", "effect": "allow" }
  ]
}
```

Reassess on script or trust changes. The last matching rule wins; agent rules follow
global rules. Check effective permissions after merging. Do not grant package prefixes
or assume a matching command limits the working directory, subprocesses or file access.

- Git inspection accepts ordinary argument variations. For captured review evidence, use `--no-ext-diff --no-textconv`; raw hashing uses `git hash-object --no-filters -- <file>`.
- Git configuration-value queries may expose secrets and are not preapproved. `git grep` also remains approval-gated because option variants can launch pager helpers; use dedicated search tools or ordinary `rg`/`grep` instead.
- Formatters, lint autofix and tests can write files. The reviewer denies writes and delegation. Explore also denies shell. Explore and the reviewer can read `.env.example` templates; keep them free of secrets.
- Supply frozen inputs directly to the reviewer or under an explicitly allowed `external_directory` root. Its rules deny writing, shell and delegation, allow reads and skills, deny `.env` files and variants except the template, and block `*opencode.json*`. The reviewer's own `*` deny also overrides global `external_directory` rules, so list every trusted external review root in its permissions. Inspect requested paths before approving access; filenames alone cannot identify secrets.
- Parsed commands are evaluated separately. A permitted inspection inside an arbitrary script does not approve that whole script. Operator-pattern rules are conservative checks, not a shell sandbox.
- Dedicated Read-tool secret rules do not govern shell search. `opencode.json` being gitignored is publication hygiene, not access control. Keep credentials out of shared files and avoid private configuration dumps.

Use non-mutating checks for read-only assignments. Permission rules assume a trusted installed toolchain and repository setup; they do not prove scripts cannot write or private files cannot be reached.

## Windows Permission-Scanning Workaround

The existing setup documents a reproduced issue on **OpenCode 1.18.35**: under PowerShell, `git diff --stat -p -- <path>` executed despite an explicit `git diff*` deny, while the form without the standalone `--` was blocked. That runtime's shell implementation skips a Bash permission request when its parsed command scan yields no patterns; the observed behavior is consistent with that path, but the exact AST was not captured.

Git Bash blocked both forms in the original denial probe. This is a workaround for that reproduced case, not a universal guarantee or a fresh validation of other versions. Keep Git's `--` argument separator; removing it is not the solution.

The template permits selected inspection cmdlets through this fixed form:

```sh
powershell -NoProfile -NonInteractive -Command 'Test-Path README.md'
```

Equivalent listed `pwsh` forms cover `Test-Path`, `Get-ChildItem`, `Get-Item`, `Get-Location`, `Select-String`, and `Get-FileHash`. Other invocation forms, expressions, and arbitrary PowerShell scripts require approval.

Source: [OpenCode v1.18.35 shell implementation](https://github.com/anomalyco/opencode/blob/v1.18.35/packages/opencode/src/tool/shell.ts).
