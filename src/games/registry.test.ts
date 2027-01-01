import { expect, test } from 'vitest'
import i18n from 'i18next'
import '../i18n'
import { games, validateRegistry, type GameDefinition } from './registry'

const entry: GameDefinition = {
  id: 'sample',
  titleKey: 'sample.title',
  descriptionKey: 'sample.description',
  load: async () => ({ default: () => null }),
}

test('registry IDs are unique and route-safe', () => {
  expect(() => validateRegistry([entry, entry])).toThrow(/duplicate/)
  expect(() => validateRegistry([{ ...entry, id: 'bad/id' }])).toThrow(
    /Invalid/,
  )
  expect(new Set(games.map((game) => game.id)).size).toBe(games.length)
})

test('only one default can be selected, regardless of order', () => {
  const selected = { ...entry, id: 'selected', isDefault: true }
  expect(validateRegistry([])).toBeUndefined()
  expect(validateRegistry([entry])).toBeUndefined()
  expect(validateRegistry([entry, selected])).toBe(selected)
  expect(() =>
    validateRegistry([{ ...entry, isDefault: true }, selected]),
  ).toThrow(/Only one/)
})

test('all registered games have Ukrainian titles and descriptions', () => {
  expect(games.length).toBeGreaterThan(0)
  for (const game of games) {
    for (const key of [game.titleKey, game.descriptionKey]) {
      expect(i18n.getResource('uk', 'translation', key)).toMatch(/[а-яіїєґ]/i)
    }
  }
})
