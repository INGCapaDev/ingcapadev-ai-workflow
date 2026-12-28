# INGCapaDev AI Workflow

Capa is a small OpenCode V2 workflow. Use a cheap worker directly for routine patches.
Use the lead when a decision, parallel investigation or integration needs judgment.
You keep control of consequential choices and delivery.

## Quick start

Use Node.js 22+ to build a portable configuration. There are no npm dependencies.
OpenCode itself and access to the selected models are required to run it.

```sh
git clone --branch feat/capa-native https://github.com/INGCapaDev/ingcapadev-ai-workflow.git
cd ingcapadev-ai-workflow
node --test
node scripts/pack.mjs ../capa-preview mixed
```

Review the resulting `opencode.json` and model IDs. For a clean project with no existing
`.opencode` directory, run the packer from this checkout with that project's destination.

```sh
node scripts/pack.mjs ../my-project/.opencode mixed
```

Start a **new session** in the target project. Existing sessions can keep their old agent.
For an existing installation, follow the [migration guide](docs/configuration.md) first.
Keep your current setup until you have verified the new one. Regenerate into a new directory
to change profiles. The packer refuses existing destinations.

## Which agent?

| Situation | Select | Expected behavior |
| --- | --- | --- |
| Known fix, local refactor, focused test | `capa-worker` | One economic session in mixed, no frontier handoff |
| Ambiguity, larger implementation, integration | `ingcapa-dev-orchestrator` (default) | Define acceptance, delegate bounded work, inspect final diff |
| Independent research | Lead + request parallel investigation | Bounded read-only scouts and one synthesis |
| Consequential risk or explicit review | Lead + `/review` | Fresh reviewer, concrete counterexamples and proof gaps |

Selecting the lead spends a lead turn even for trivial requests. Select the worker upfront
to avoid that cost. Native agents, skills and background sessions handle coordination.
No extra orchestrator, persistent memory service or MCP server is required.

## Human control

- Ordinary authorized work can proceed through local corrections without plan paperwork.
- `/plan` proposes outcomes. `/reslice` compares groupings. Both are read-only.
- `/proceed` runs one approved slice and stops for human acceptance.
- `/review` reports findings without editing. A clean review never authorizes publication.
- Add `--extras` after the profile for `/todo`, `/improve-ai` and instruction authoring.
  [Optional backlog](skills/task-backlog/SKILL.md) stays compatible with project TODO files.

## Customize

Edit [model routing](scripts/config.mjs) and [language patterns](skills/coding-conventions/SKILL.md)
in the source checkout, then rebuild. The [global contract](AGENTS.md) is compiled into
custom system prompts. Keep product-specific rules in the target project's own AGENTS.md.
See [configuration, verification and measurement](docs/configuration.md).

A smaller prompt is a static property. Check actual consumption, time, regressions and human
interruptions on matched work before adopting a routing change.
