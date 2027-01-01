import { Gamepad } from '../../shared/components/Gamepad'
import { useTranslation } from 'react-i18next'
import { games } from '../../games/registry'
import { GameCard } from './GameCard'

export function GameCatalog() {
  const { t } = useTranslation()
  return (
    <>
      <h1 className="mb-6 text-4xl font-black tracking-tight sm:text-5xl">
        {t('games')}
      </h1>
      {games.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <li key={game.id}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-panel bg-sky-panel flex flex-col items-center px-5 py-14 text-center sm:py-20">
          <Gamepad />
          <p className="text-xl font-bold sm:text-2xl">{t('comingSoon')}</p>
        </div>
      )}
    </>
  )
}
