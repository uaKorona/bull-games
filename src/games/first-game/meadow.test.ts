import { test, expect } from 'vitest'
import { eat, initialGrass, sites } from './meadow'
test('only the chosen patch moves to a free site and cannot be eaten twice', () => {
  for (const random of [0, 0.5, 0.99999]) {
    const [a, b, c] = initialGrass
    const next = eat(initialGrass, b, random)
    expect(next[0]).toBe(a)
    expect(next[2]).toBe(c)
    expect(sites).toContain(next[1])
    expect(initialGrass).not.toContain(next[1])
    expect(eat(next, b, random)).toBe(next)
  }
})
