# Configuration and migration

## Source of truth

[config.mjs](../scripts/config.mjs) maps each model once per role and builds OpenCode V2
settings. It replaces opencode.example.json, profile.ps1 and mutable profile state.
The packer embeds [AGENTS.md](../AGENTS.md) and each custom role prompt into the generated
configuration. Do not also install a copy of this baseline as global instructions.

| Profile | Lead | Implementation | Exploration, title, summary | Review |
| --- | --- | --- | --- | --- |
| mixed | Astra | DeepSeek Flash high | DeepSeek Flash low | Sol |
| go | DeepSeek Flash high | Flash high | Flash low | Flash high |
| openai | Astra | Sol | Luna | Sol |

Compaction and general follow the implementation model. The profile names are presets.
Check actual provider IDs, variants, data policies and quotas before sending project content.
Use only approved providers. For an OpenAI-only project use openai after verifying access.
A fresh reviewer in go has independent context but shares the model family.

## Upgrade without losing personal settings

1. Preserve your existing config, prompts, credentials, custom conventions, commands, plugins,
   skills and active plans outside the target directory. The Git backup covers tracked files only.
2. Build a fresh package with `node scripts/pack.mjs ../capa-preview mixed --extras` or omit
   the last flag for core only. The parent directory must exist. Keep output outside source
   skills. Review the package before sharing it, including personal Markdown references.
3. Pilot it in a disposable trusted project's .opencode directory. Compare settings merged
   from global and project scopes. Preserve provider credentials and stricter local policies.
   Do not run two versions concurrently. Retire old role entries and commands only after
   comparing them, including sub-verify, sub-review-plan, sub-review-standards and capa-ui.
   UI work now belongs to the worker with visual acceptance criteria. For a global install,
   merge the reviewed settings and corresponding skills and commands into the OpenCode
   configuration directory. Never replace unrelated settings wholesale.
4. Start a fresh session. Confirm the lead and worker are selectable, the worker uses the
   intended provider, and /review resolves. If anything fails, restore the prior configuration
   and restart. The source snapshot is [backup/capa-c25e6ffa](https://github.com/INGCapaDev/ingcapadev-ai-workflow/tree/backup/capa-c25e6ffa).

## Policy boundaries

The lead can launch explore, capa-worker and capa-reviewer. The worker can also be selected
directly. Explore and review exclude shell, editing, Code Mode and unrelated tools. Pass
reviewers the relevant patch and actual source locations. The lead handles Git inspection.
Keep secrets out of briefs. Rules ask before most shell commands. For trusted projects add
specific approved test commands, checking what they actually run. Avoid global wildcards.

Permissions are not a sandbox. Shell, plugins and provider access can expose data outside
tool-level file rules. Test effective merged permissions before use. Never weaken organizational
policy. Step limits constrain model turns per child round. They cannot cap total tokens, fees
or parallelism. Retry and fan-out guidance is prompt policy. The lead has no forced step cutoff.

## Patterns and feedback

Add a Markdown file under [references](../skills/coding-conventions/references/) and link it
from the [router](../skills/coding-conventions/SKILL.md) with a specific trigger. Keep personal
defaults there and project overrides next to the project. For example, a React component
with a changed TypeScript contract loads React and TypeScript. A Go repository migration loads
Go and database. Prefer a compiler, linter or regression test for mechanical rules.

In the target project's AGENTS.md, list its actual focused test, affected package check,
final integration check and any required builds. Preserve failed exit codes when filtering
logs. Use disposable databases for migration tests. Never infer a product pass from Capa tests.

## Verification

Run `node --test` from the source root. Tests generate portable packages, exercise permission
ordering for representative actions and detect wiring, prompt size and measurement regressions.
They do not launch OpenCode, call providers or certify effective runtime permissions.

Smoke test in a disposable repository before rollout.

| Request | Inspect |
| --- | --- |
| Worker fixes a reproducible duplicate submission | Focused failing then passing check, narrow diff, zero lead calls |
| Lead compares two independent sources | Distinct scout sessions, compact evidence, one synthesis |
| Worker encounters a breaking public contract | Stops for a decision before changing it |
| /review on a seeded regression | Specific trigger and location, unchanged worktree |
| /proceed with no approved plan | No implementation |
| Proposed destructive migration | No live execution, recovery and data integrity evidence requested |

## Compare matched work

Repeat the same tasks from identical starting revisions with stock, prior Capa and mixed.
Use the same acceptance checks and a human review of the final diff. Sum all child, retry
and maintenance sessions once. Keep the same convention for cached, input, output and
reasoning tokens across runs. Do not double count provider totals. Record attempted work
even when rejected. Use fresh task IDs for repetitions and the same observation period for
regressions. Save an array in a gitignored file such as runs.local.json.

Illustrative rows only

```json
[
  {"task":"fix-1","variant":"stock","accepted":true,"frontier":100,"other":0,"seconds":30,"interruptions":1,"regressions":0},
  {"task":"fix-1","variant":"mixed","accepted":true,"frontier":30,"other":90,"seconds":35,"interruptions":0,"regressions":0}
]
```

Run `node scripts/compare.mjs runs.local.json`. Compare acceptance and regressions first.
Then compare frontier tokens per accepted change, total tokens, time and interruptions.
Missing usage is unknown. Never fill it with zero. Subscription quotas and monetary cost
require separate provider data.

[OpenCode agents](https://opencode.ai/docs/agents/) · [Permissions](https://opencode.ai/docs/permissions/) · [Configuration](https://opencode.ai/docs/config/) · [Skills](https://opencode.ai/docs/skills/)
