import test from 'node:test'
import assert from 'node:assert/strict'
import { compare } from '../scripts/compare.mjs'

const row = { task: 'one', variant: 'stock', accepted: true, frontier: 9, other: 2,
  seconds: 4, interruptions: 0, regressions: 0 }
const other = { ...row, variant: 'mixed', accepted: false, frontier: 3 }

test('includes failed work and does not invent a cost for zero successes', () => {
  const [a, b] = compare([row, other, { ...row, task: 'two', accepted: false }, { ...other, task: 'two' }])
  assert.equal(a.frontierPerAccepted, 18)
  assert.equal(a.total, 22)
  assert.equal(b.frontierPerAccepted, null)
  assert.equal(b.frontier, 6)
})

test('rejects missing data, duplicates and unpaired comparisons', () => {
  assert.throws(() => compare([row, { ...other, other: undefined }]), /Invalid/)
  assert.throws(() => compare([row, { ...other, seconds: -2 }]), /Invalid/)
  assert.throws(() => compare([row, row, other]), /Duplicate/)
  assert.throws(() => compare([row, { ...other, task: 'two' }]), /Mismatched/)
})
