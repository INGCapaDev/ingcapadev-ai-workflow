---
name: model-profiles
description: Switch the active OpenCode model profile, create or edit a profile, or inspect per-agent model routing with scripts/profile.ps1 and scripts/profiles.json.
---

# Model Profiles

Profiles change only the model assigned to each agent. Prompts, permissions, MCP servers,
plugins, and other shared settings stay in `opencode.json`.

Files:

- `scripts/profiles.json` — named profiles; every profile must define every agent configured in
  `opencode.json`.
- `scripts/profile.ps1` — validates the chosen profile, writes agent models into the active
  `opencode.json` (following its symlink), records `active`, and runs `opencode reload`.

Run from any directory; on Windows the live paths are under
`%USERPROFILE%\.config\opencode`:

```powershell
pwsh -NoProfile -File "$HOME/.config/opencode/scripts/profile.ps1" list
pwsh -NoProfile -File "$HOME/.config/opencode/scripts/profile.ps1" mixed
pwsh -NoProfile -File "$HOME/.config/opencode/scripts/profile.ps1" openai
pwsh -NoProfile -File "$HOME/.config/opencode/scripts/profile.ps1" go
```

## Switch a profile

1. Run `list` and pick a profile name from `scripts/profiles.json`.
2. Run the script with that name. It refuses unknown profiles, incomplete routing, and unknown
   agent names.
3. It writes the config and reloads OpenCode. Existing sessions may retain their selected model;
   start a new session or reload the agent when you need the new primary model immediately.

## Create or edit a profile

1. Open `scripts/profiles.json` and duplicate an existing profile under `profiles` with a new
   slug name.
2. Set `provider/model#variant` for every agent key present in `opencode.json`. Keep every
   profile complete; omitted agents are not silently inherited.
3. Prefer the standard `opencode-go/deepseek-v4.1-flash` variants (`#low` for lightweight roles,
   `#high` for implementation). Use `opencode-go/deepseek-v4.1-flash-fast` only when latency is
   worth the higher Go usage, and avoid Ultra Fast unless explicitly requested.
4. Run `list` and apply the profile. The script updates `active` and reloads OpenCode.

Keep shared workflow rules, permissions, and prompts in `opencode.json` and `prompts/`; do not
copy them into profiles. If a new agent is added to `opencode.json`, add it to every profile
before switching.
