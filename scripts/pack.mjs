import { lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { config } from './config.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const core = ['coding-conventions', 'planning', 'review', 'swarm', 'pr', 'simplify', 'catch-up']
const commands = ['plan', 'proceed', 'reslice', 'review']

// Only package public skill documents. Never copy an entire personal config directory.
function documents(dir) {
  const folder = join(root, dir)
  if (lstatSync(folder).isSymbolicLink()) throw Error('Unexpected link: ' + dir)
  return readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (entry.name.startsWith('.')) return []
    if (entry.isSymbolicLink()) throw Error('Unexpected link: ' + path)
    if (entry.isDirectory()) return documents(path)
    return entry.isFile() && entry.name.endsWith('.md') ? [path] : []
  })
}

export function pack(destination, profile, extras = false) {
  const settings = config(profile)
  const skills = extras ? [...core, 'task-backlog', 'improve-ai', 'writing-for-agents'] : core
  const names = extras ? [...commands, 'todo', 'improve-ai'] : commands
  const files = [
    ...skills.flatMap(name => documents(join('skills', name))),
    ...names.map(name => join('commands', name + '.md')),
  ]
  const contents = files.map(path => {
    const source = join(root, path)
    if (!lstatSync(source).isFile()) throw Error('Unexpected file: ' + path)
    return [path, readFileSync(source)]
  })
  mkdirSync(destination) // Exclusive creation protects existing installations.
  for (const [path, content] of contents) {
    const target = join(destination, path)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content, { flag: 'wx' })
  }
  writeFileSync(join(destination, 'opencode.json'), JSON.stringify(settings, null, 2) + '\n', { flag: 'wx' })
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [destination, profile = 'mixed', option, ...rest] = process.argv.slice(2)
  if (!destination || (option && option !== '--extras') || rest.length) {
    throw Error('Usage: node scripts/pack.mjs NEW_DIRECTORY [mixed|go|openai] [--extras]')
  }
  pack(resolve(destination), profile, option === '--extras')
}
