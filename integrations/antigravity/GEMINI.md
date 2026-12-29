# Capa for Antigravity

The shared baseline in `AGENTS.md` applies unchanged; this file adds only the Antigravity layer.

- Capa is the default methodology and replaces legacy orchestrator, SDD workflow or task-template
  rules; follow Capa on overlap.
- `capa` is the primary agent (`mainAgent: true`, `subagent: false`, `model: inherit`); keep the
  conversation's model or Orchestrator selection.
- Use native `research` for read-only and decision-changing research, including background runs;
  `browser` checks real UI; native subagents or Orchestrator handle routine work. Keep design,
  integration and human transitions with Capa.
- Consult Context7 for current library documentation before relying on recalled APIs.
- On Antigravity Desktop only, resolve the Engram project directory from the workspace with
  `mem_current_project({directory:<workspace>})`, then pass the explicit `project` in
  `mem_context`/`mem_search` if warranted by the mismatch from the MCP process cwd.
