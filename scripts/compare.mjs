import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// One row per task and variant, including all retries and child sessions.
export function compare(rows) {
  if (!Array.isArray(rows) || !rows.length) throw Error('Expected a nonempty array')
  const groups = new Map()
  const fields = ['frontier', 'other', 'seconds', 'interruptions', 'regressions']
  for (const row of rows) {
    const { task, variant, accepted } = row
    if (![task, variant].every(x => typeof x === 'string' && x.trim()) ||
        typeof accepted !== 'boolean' ||
        !fields.every(k => Number.isSafeInteger(row[k]) && row[k] >= 0)) {
      throw Error('Invalid measurement for ' + task)
    }
    if (!groups.has(variant)) groups.set(variant, new Map())
    const group = groups.get(variant)
    if (group.has(task)) throw Error('Duplicate task ' + task)
    group.set(task, row)
  }
  if (groups.size < 2) throw Error('Supply at least two variants')
  const tasks = [...groups.values().next().value.keys()]
  return [...groups].map(([variant, group]) => {
    if (group.size !== tasks.length || !tasks.every(key => group.has(key))) {
      throw Error('Mismatched task sets')
    }
    const runs = [...group.values()]
    const sum = key => runs.reduce((total, row) => total + row[key], 0)
    const accepted = runs.filter(r => r.accepted).length
    const frontier = sum('frontier')
    return {
      variant, tasks: runs.length, accepted, frontier, total: frontier + sum('other'),
      frontierPerAccepted: accepted ? Math.round(frontier / accepted) : null,
      seconds: sum('seconds'), interruptions: sum('interruptions'), regressions: sum('regressions'),
    }
  })
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.table(compare(JSON.parse(readFileSync(process.argv[2], 'utf8'))))
}
