import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { GameDefinition } from '../../games/registry'

export function GameCard({ game }: { game: GameDefinition }) {
  const { t } = useTranslation()
  return (
    <Link
      to={`/games/${game.id}`}
      className="group rounded-panel bg-sky-panel flex h-full items-center gap-5 p-6 hover:bg-sky-200"
    >
      <div className="min-w-0 flex-1 wrap-anywhere">
        <h2 className="text-2xl font-black group-hover:underline">
          {t(game.titleKey)}
        </h2>
        <p className="mt-2 font-medium">{t(game.descriptionKey)}</p>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="bg-action size-12 shrink-0 rounded-full p-3 text-white"
        fill="currentColor"
      >
        <path d="M6 3 21 12 6 21Z" />
      </svg>
    </Link>
  )
}
