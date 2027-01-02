import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, test, vi } from 'vitest'
import '../../i18n'
import type { GameDefinition } from '../../games/registry'
import { AppRoutes } from './AppRoutes'

const fixtures = vi.hoisted(() => ({
  games: [] as GameDefinition[],
  defaultGame: undefined,
}))
vi.mock('../../games/registry', () => fixtures)

afterEach(() => {
  cleanup()
  fixtures.games.length = 0
  vi.unstubAllGlobals()
})

function openRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

function register() {
  const load = vi.fn<GameDefinition['load']>()
  fixtures.games.push({
    id: 'fixture',
    titleKey: 'firstGame.title',
    descriptionKey: 'firstGame.description',
    load,
  })
  return load
}

test('empty catalog shows the Ukrainian empty state', () => {
  openRoute('/games')
  screen.getByText('Скоро тут з’являться ігри!')
  expect(screen.queryByRole('list')).toBeNull()
})

test('catalog translates card content and links without loading the game', () => {
  const load = register()
  openRoute('/games')
  screen.getByRole('heading', { name: 'Нагодуй бичка' })
  screen.getByText('Клацни на травичці, щоб бичок її з’їв!')
  expect(
    screen.getByRole('link', { name: /Нагодуй бичка/ }).getAttribute('href'),
  ).toBe('/games/fixture')
  expect(load).not.toHaveBeenCalled()
})

test('unknown game offers a working catalog link', () => {
  const load = register()
  openRoute('/games/unknown')
  screen.getByRole('heading', { name: 'Гру не знайдено' })
  fireEvent.click(screen.getByRole('link', { name: 'Назад до ігор' }))
  screen.getByRole('heading', { name: 'Ігри' })
  expect(load).not.toHaveBeenCalled()
})

test('a failed import can be retried on the same route', async () => {
  const load = register()
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ default: () => <p>Recovered</p> })
  const path = '/games/fixture'
  const view = openRoute(path)
  screen.getByRole('status')
  expect((await screen.findByRole('alert')).textContent).toBe(
    'Не вдалося завантажити гру.',
  )
  const retry = screen.getByRole('button', { name: 'Спробувати ще раз' })
  // jsdom cannot reload documents. Verify the reload request and simulate the new mount.
  const reload = vi.fn()
  vi.stubGlobal(
    'window',
    new Proxy(window, {
      get(target, key) {
        return key === 'location' ? { reload } : Reflect.get(target, key)
      },
    }),
  )
  fireEvent.click(retry)
  vi.unstubAllGlobals()
  expect(reload).toHaveBeenCalledOnce()
  view.unmount()
  openRoute(path)
  await screen.findByText('Recovered')
  expect(load).toHaveBeenCalledTimes(2)
})
