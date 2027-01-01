import { games as registered, validateRegistry } from '../src/games/registry'

export const games = registered.map((game) => ({ ...game, isDefault: false }))
export const defaultGame = validateRegistry(games)
