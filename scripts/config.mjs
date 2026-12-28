import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const system = role => [read('AGENTS.md'), read('prompts/capa/' + role + '.md')].join('\n')
const rule = (action, effect, resource = '*') => ({ action, resource, effect })
const lead = 'ingcapa-dev-orchestrator'

const frontier = 'openai/gpt-6.3-astra#medium'
const review = 'openai/gpt-6.2-sol#medium'
const flash = 'opencode-go/deepseek-v4.1-flash'
const economy = { worker: flash + '#high', scout: flash + '#low' }
export const profiles = {
  mixed: { ...economy, lead: frontier, review },
  go: { ...economy, lead: economy.worker, review: economy.worker },
  openai: { lead: frontier, review, worker: review, scout: 'openai/gpt-6-luna#high' },
}

const workerRestrictions = ['git add', 'git commit', 'git push', 'git reset', 'git clean',
  'git restore', 'git checkout', 'git switch', 'git merge', 'git rebase', 'gh pr', 'gh release']
  .map(command => rule('shell', 'deny', command + ' *'))
const children = ['explore', 'capa-worker', 'capa-reviewer']
const noChildren = rule('subagent', 'deny')
const protectEnv = ['.env', '.env.*', '*/.env', '*/.env.*'].flatMap(path =>
  ['read', 'edit'].map(action => rule(action, 'deny', path)))
const readOnly = [
  rule('*', 'deny'),
  ...['read', 'glob', 'grep'].map(action => rule(action, 'allow')),
  ...protectEnv,
]

export function config(profile = 'mixed') {
  if (!Object.hasOwn(profiles, profile)) throw Error('Unknown profile: ' + profile)
  const model = profiles[profile]
  return {
    $schema: 'https://opencode.ai/config.json',
    default_agent: lead,
    permissions: [
      rule('external_directory', 'ask'),
      rule('shell', 'ask'),
      ...['git status --short', 'git diff', 'git diff --stat', 'git diff --cached']
        .map(command => rule('shell', 'allow', command)),
      ...protectEnv,
    ],
    agents: {
      [lead]: {
        mode: 'primary', model: model.lead, system: system('orchestrator'),
        description: 'Choose direction, delegate bounded work and integrate evidence.',
        permissions: [noChildren, ...children.map(id => rule('subagent', 'allow', id))],
      },
      'capa-worker': {
        mode: 'all', model: model.worker, system: system('worker'), steps: 40,
        description: 'Implement and test one scoped outcome. Select directly for routine work.',
        permissions: [noChildren, ...workerRestrictions, rule('skill', 'deny'), rule('skill', 'allow', 'coding-conventions')],
      },
      'capa-reviewer': {
        mode: 'subagent', model: model.review, system: system('reviewer'), steps: 18,
        description: 'Independently check a supplied candidate for concrete regressions.',
        permissions: [...readOnly, rule('skill', 'allow', 'coding-conventions')],
      },
      explore: {
        model: model.scout, steps: 12,
        permissions: [...readOnly, rule('webfetch', 'ask'), rule('websearch', 'ask')],
      },
      general: { model: model.worker, permissions: [noChildren] },
      title: { model: model.scout },
      summary: { model: model.scout },
      compaction: { model: model.worker },
    },
  }
}
