import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, Route, Routes, useParams } from 'react-router'
import { GameCatalog } from '../../features/game-catalog/GameCatalog'
import { defaultGame, games, type GameDefinition } from '../../games/registry'
import { appConfig } from '../config'
import { AppLayout } from '../layouts/AppLayout'

function RoutePanel({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const { t } = useTranslation()
  return (
    <div className="rounded-panel bg-sky-panel px-5 py-12 text-center">
      <h1 className="mb-6 text-3xl font-black sm:text-5xl">{title}</h1>
      {children}
      <Link
        className="bg-action mt-8 inline-block rounded-full px-6 py-3 font-bold text-white hover:underline"
        to="/games"
      >
        {t('back')}
      </Link>
    </div>
  )
}

function GameLoader({ game }: { game: GameDefinition }) {
  const { t } = useTranslation()
  const [result, setResult] = useState<
    Awaited<ReturnType<GameDefinition['load']>> | 'loading' | 'failed'
  >('loading')

  useEffect(() => {
    let active = true
    game.load().then(
      (module) => {
        if (active) setResult(module)
      },
      () => {
        if (active) setResult('failed')
      },
    )
    return () => {
      active = false
    }
  }, [game])

  if (result === 'loading') return <p role="status">{t('loading')}</p>
  if (result === 'failed') {
    return (
      <div>
        <p role="alert">{t('loadFailed')}</p>
        {/* Reload the current hash route to clear cached module failures. */}
        <button
          className="mt-4 cursor-pointer rounded-full bg-white px-6 py-3 font-bold hover:underline"
          onClick={() => window.location.reload()}
        >
          {t('retry')}
        </button>
      </div>
    )
  }
  const Game = result.default
  return <Game />
}

function GameRoute() {
  const { t } = useTranslation()
  const { id } = useParams()
  const game = games.find((entry) => entry.id === id)
  if (!game)
    return (
      <RoutePanel title={t('gameMissing')}>
        <p>{t('unknownGame')}</p>
      </RoutePanel>
    )
  return (
    <>
      <h1 className="sr-only">{t(game.titleKey)}</h1>
      <GameLoader key={game.id} game={game} />
    </>
  )
}

export function AppRoutes() {
  const { t } = useTranslation()
  const startPath =
    appConfig.autoStartDefaultGame && defaultGame
      ? `/games/${defaultGame.id}`
      : '/games'

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to={startPath} replace />} />
        <Route path="games" element={<GameCatalog />} />
        <Route path="games/:id" element={<GameRoute />} />
        <Route
          path="*"
          element={
            <RoutePanel title={t('missing')}>
              <p className="mx-auto max-w-md text-lg">{t('explanation')}</p>
            </RoutePanel>
          }
        />
      </Route>
    </Routes>
  )
}
