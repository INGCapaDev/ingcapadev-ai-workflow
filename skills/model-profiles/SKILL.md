---
name: model-profiles
description: Inspect OpenCode model routing, sync the shared selection, switch profiles, or create and edit profiles.
---

# Model Profiles

Use PowerShell 7+ and the installed `scripts/profile.ps1`. Set `$root` to the user's
configuration directory if it differs from the default. The script targets the `opencode.json`
beside `scripts/`, following file symlinks. A linked `scripts/` shares `profiles.json` with
the checkout; a copy has its own selection.

## Inspect, sync or switch

```powershell
$root = "$HOME/.config/opencode"
$selector = Join-Path $root 'scripts/profile.ps1'
pwsh -NoProfile -File $selector list
```

- **Inspect:** stop after `list` for status. For exact routes, consult `scripts/profiles.json`.
  Compare effective routes via `opencode debug agents`, selecting only IDs and models.
  Project overrides and existing sessions can differ. Check Explore before broad research;
  if its route is absent or unexpected, report drift and avoid inherited-model fan-out.
- **Sync:** `pwsh -NoProfile -File $selector sync` applies the manifest's `active` selection
  locally without changing it. Use after a pull when asked to adopt the shared routing.
- **Switch:** pass the requested name instead of `sync` to change `active` as well.
  `openai` uses OpenAI, `go` uses DeepSeek, and `mixed` uses both.

Only managed agent models are updated. After a change, verify with `list`. A reload warning
means the write succeeded; suggest `/reload` if needed. On write failure, check `list` and
the manifest diff before retrying. Never dump private configuration or commit a selection
without authorization.

## Create or edit a profile

1. Duplicate a route under `profiles` in `scripts/profiles.json`. Use a unique slug other
   than `list` or `sync`. Leave `active` unchanged unless a switch was requested.
2. Set `provider/model` or `provider/model#variant` for every managed agent. All profiles
   must name the same agents. Each must exist in `opencode.json`; extra local agents are
   preserved. Keep prompts, permissions, plugins and MCP out of the manifest.
3. Prefer the standard `opencode-go/deepseek-v4.1-flash` variants (`#low` for lightweight roles,
   `#high` for implementation). Use `opencode-go/deepseek-v4.1-flash-fast` only when latency is
   worth the higher Go usage, and avoid Ultra Fast unless explicitly requested.
4. Run `list` to validate the manifest. Confirm provider access and model availability
   separately; apply the edited route only when requested.
