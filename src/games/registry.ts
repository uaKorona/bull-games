import type { ComponentType } from 'react'

export interface GameDefinition {
  readonly id: string
  readonly isDefault?: boolean
  readonly titleKey: string
  readonly descriptionKey: string
  readonly load: () => Promise<{ default: ComponentType }>
}

export const games: readonly GameDefinition[] = [
  {
    id: 'first-game',
    isDefault: true,
    titleKey: 'firstGame.title',
    descriptionKey: 'firstGame.description',
    load: () => import('./first-game/FirstGame'),
  },
]

const ids = new Set<string>()
for (const { id } of games) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) {
    throw new Error(`Invalid or duplicate game ID: ${id}`)
  }
  ids.add(id)
}

const defaults = games.filter((game) => game.isDefault)
if (defaults.length > 1) {
  throw new Error('Only one game can be the default')
}

export const defaultGame: GameDefinition | undefined = defaults[0]
