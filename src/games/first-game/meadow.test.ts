import { test, expect } from 'vitest'
import { eat, initialGrass, sites } from './meadow'

test('each starting patch gets its own scale from 25% through 100%', () => {
  const rolls = [0, 0.5, 0.99999]
  const grass = initialGrass(() => rolls.shift()!)
  expect(grass.map((p) => p.scale)).toEqual([0.25, 0.63, 1])
})

test('only the chosen patch moves and rerolls its size, once per bite', () => {
  for (const random of [0, 0.5, 0.99999]) {
    const grass = initialGrass(() => 0)
    const [a, b, c] = grass
    const next = eat(grass, b.site, () => random)
    expect(next[0]).toBe(a)
    expect(next[2]).toBe(c)
    expect(sites).toContain(next[1].site)
    expect(grass.map((p) => p.site)).not.toContain(next[1].site)
    expect(next[1].scale).toBe(random === 0 ? 0.25 : random === 0.5 ? 0.63 : 1)
    expect(eat(next, b.site)).toBe(next)
  }
})
