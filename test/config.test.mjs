import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { config, profiles } from '../scripts/config.mjs'
import { pack } from '../scripts/pack.mjs'

function staging(t) {
  const root = mkdtempSync(join(tmpdir(), 'capa-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return join(root, '.opencode')
}

// Small policy oracle for the whole-value wildcards used in this package.
function matches(pattern, value) {
  if (pattern.endsWith(' *') && value === pattern.slice(0, -2)) return true
  const escaped = pattern.replaceAll('.', '\\.').replaceAll('*', '.*')
  return new RegExp('^' + escaped + '$').test(value)
}

function permission(settings, id, action, resource = '*') {
  const rules = [...settings.permissions, ...settings.agents[id].permissions]
  return rules.findLast(r => matches(r.action, action) && matches(r.resource, resource))?.effect
}

for (const profile of ['mixed', 'go', 'openai']) {
  test(profile + ' resolves every role and restricts delegation', () => {
    const settings = config(profile)
    const { agents, default_agent: lead } = settings
    assert.equal(agents[lead].mode, 'primary')
    for (const agent of Object.values(agents)) {
      assert.match(agent.model, /^[\w-]+\/[\w.-]+#[\w-]+$/)
      if (agent.system) assert.ok(agent.system.startsWith('# Capa\n'))
      if (profile !== 'mixed') assert.ok(agent.model.startsWith(profile === 'go' ? 'opencode-go/' : 'openai/'))
    }
    const allowed = agents[lead].permissions.filter(r => r.action === 'subagent' && r.effect === 'allow')
    assert.deepEqual(allowed.map(r => r.resource).sort(), ['capa-reviewer', 'capa-worker', 'explore'])
    for (const { resource: id } of allowed) {
      assert.ok(agents[id].steps > 0)
      assert.equal(permission(settings, lead, 'subagent', id), 'allow')
      assert.equal(permission(settings, id, 'subagent', 'explore'), 'deny')
    }
    assert.equal(permission(settings, lead, 'subagent', 'general'), 'deny')
    assert.equal(permission(settings, lead, 'shell', 'git push'), 'ask')
    for (const command of ['git reset --hard', 'git push', 'git commit -m change', 'gh pr merge']) {
      assert.equal(permission(settings, 'capa-worker', 'shell', command), 'deny')
    }
    assert.equal(permission(settings, 'capa-worker', 'shell', 'git diff'), 'allow')
    assert.equal(permission(settings, 'capa-worker', 'shell', 'pnpm test'), 'ask')
    for (const id of ['explore', 'capa-reviewer']) {
      for (const action of ['shell', 'edit', 'execute', 'sample_mcp_write']) {
        assert.equal(permission(settings, id, action, 'git diff'), 'deny')
      }
      assert.equal(permission(settings, id, 'read', 'main.go'), 'allow')
      assert.equal(permission(settings, id, 'read', 'src/.env.local'), 'deny')
    }
  })
}

test('mixed keeps routine calls off the frontier and bounds the lead text', () => {
  const settings = config()
  for (const [id, agent] of Object.entries(settings.agents)) {
    const high = id === settings.default_agent || id === 'capa-reviewer'
    assert.ok(agent.model.startsWith(high ? 'openai/' : 'opencode-go/'), id)
  }
  const bytes = Buffer.byteLength(settings.agents[settings.default_agent].system)
  assert.ok(bytes <= 3500, 'Lead prompt grew to ' + bytes + ' bytes')
  assert.equal(settings.agents['capa-worker'].mode, 'all')
  assert.deepEqual(Object.keys(profiles).sort(), ['go', 'mixed', 'openai'])
})

for (const extras of [false, true]) {
  test('portable package resolves commands, skills and references, extras=' + extras, t => {
    const dir = staging(t)
    pack(dir, 'mixed', extras)
    const settings = JSON.parse(readFileSync(join(dir, 'opencode.json'), 'utf8'))
    assert.deepEqual(settings, config())
    const skills = readdirSync(join(dir, 'skills'))
    assert.equal(skills.length, extras ? 10 : 7)
    assert.equal(skills.includes('task-backlog'), extras)
    for (const name of skills) {
      const folder = join(dir, 'skills', name)
      const source = readFileSync(join(folder, 'SKILL.md'), 'utf8')
      assert.ok(source.startsWith('---\nname: ' + name + '\ndescription: '))
      for (const [, path] of source.matchAll(/\]\(([^)]+\.md)\)/g)) {
        if (!path.includes('://')) assert.ok(existsSync(join(folder, path)), path)
      }
    }
    const commands = readdirSync(join(dir, 'commands'))
    assert.equal(commands.length, extras ? 6 : 4)
    for (const file of commands) {
      const source = readFileSync(join(dir, 'commands', file), 'utf8')
      assert.ok(source.includes('agent: ' + settings.default_agent))
      assert.ok(skills.includes(source.match(/Load the `([\w-]+)` skill/)?.[1]), file)
      assert.ok(source.includes('$ARGUMENTS'))
    }
    for (const name of ['typescript', 'go', 'react', 'database', 'architecture', 'hono']) {
      assert.ok(existsSync(join(dir, 'skills/coding-conventions/references', name + '.md')))
    }
  })
}

test('refuses invalid profiles and leaves an existing install intact', t => {
  const dir = staging(t)
  assert.throws(() => pack(dir, 'constructor'), /Unknown profile/)
  assert.equal(existsSync(dir), false)
  pack(dir, 'go')
  assert.throws(() => pack(dir, 'mixed'), { code: 'EEXIST' })
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'opencode.json'))), config('go'))
})
