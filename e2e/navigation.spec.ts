import { test as base, expect, type Page } from '@playwright/test'

const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400)
        errors.push(`${response.status()} ${response.url()}`)
    })
    page.on('requestfailed', (request) =>
      errors.push(`${request.failure()?.errorText} ${request.url()}`),
    )
    await use(page)
    expect(errors).toEqual([])
  },
})

async function catalog(page: Page) {
  await expect(page).toHaveURL(/\/bull-games\/#\/games$/)
  await expect(page.getByRole('heading', { name: 'Ігри' })).toBeVisible()
  await expect(page.locator('main a')).toHaveCount(1)
}
async function game(page: Page) {
  await expect(page).toHaveURL(/\/bull-games\/#\/games\/first-game$/)
  await expect(
    page.getByRole('heading', { name: 'Нагодуй бичка' }),
  ).toBeVisible()
  await expect(page.getByText('Клацни на травичці!')).toBeVisible()
}

for (const root of ['./', '#/']) {
  test(`automatic launch from ${root} and return to catalog`, async ({
    page,
  }) => {
    await page.goto(root)
    await game(page)
    await page.getByRole('link', { name: 'Назад до ігор' }).click()
    await catalog(page)
    await page.reload()
    await catalog(page)
  })
  for (const [variant, port] of [
    ['disabled', 4181],
    ['unmarked', 4182],
  ] as const) {
    test(`${variant} startup from ${root} opens the catalog`, async ({
      page,
    }) => {
      await page.goto(`http://127.0.0.1:${port}/bull-games/${root}`)
      await catalog(page)
      await page.getByRole('link', { name: /Нагодуй бичка/ }).click()
      await game(page)
    })
  }
}

test('direct game URL, refresh, brand and browser history', async ({
  page,
}) => {
  await page.goto('#/games/first-game')
  await game(page)
  await page.reload()
  await game(page)
  await page.getByRole('link', { name: 'Bull Games' }).click()
  await catalog(page)
  await page.goBack()
  await game(page)
  await page.goForward()
  await catalog(page)
})

for (const input of ['keyboard', 'mouse', 'touch']) {
  test(`catalog navigation with ${input}`, async ({ page }) => {
    if (input === 'touch')
      await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('#/games')
    await catalog(page)
    const card = page.getByRole('link', { name: /Нагодуй бичка/ })
    if (input === 'keyboard') {
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      await expect(card).toBeFocused()
      await page.keyboard.press('Enter')
    } else if (input === 'touch') await card.tap()
    else await card.click()
    await game(page)
  })
}

test('unknown game is not redirected to the default', async ({ page }) => {
  await page.goto('#/games/unknown')
  await expect(
    page.getByRole('heading', { name: 'Гру не знайдено' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Назад до ігор' }).click()
  await catalog(page)
})

test('retry reloads the real game after a one-time import failure', async ({
  page,
}) => {
  await page.route(
    '**/assets/FirstGame-*.js',
    (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: 'throw new Error("Simulated module failure")',
      }),
    { times: 1 },
  )
  await page.goto('#/games/first-game')
  await expect(page.getByRole('alert')).toHaveText(
    'Не вдалося завантажити гру.',
  )
  await page.getByRole('button', { name: 'Спробувати ще раз' }).click()
  await game(page)
})

test('only an activated patch is eaten on arrival', async ({ page }) => {
  await page.goto('./')
  const patches = page.getByRole('button', { name: /Травичка/ })
  await expect(patches).toHaveCount(3)
  const first = patches.first()
  const second = patches.nth(1)
  const bull = page.getByTestId('bull')
  const start = await bull.boundingBox()
  const original = await first.boundingBox()
  const other = await second.boundingBox()
  await first.hover()
  expect(await bull.boundingBox()).toEqual(start)
  await first.click()
  await expect.poll(() => first.boundingBox()).not.toEqual(original)
  expect(await second.boundingBox()).toEqual(other)
  await second.press('Enter')
  await expect.poll(() => second.boundingBox()).not.toEqual(other)
  await page.setViewportSize({ width: 375, height: 812 })
  const third = patches.last()
  const before = await third.boundingBox()
  await third.tap()
  await expect.poll(() => third.boundingBox()).not.toEqual(before)
  await page.getByRole('link', { name: 'Назад до ігор' }).click()
  await catalog(page)
})

test('the bull reacts only to the destination it reaches', async ({ page }) => {
  await page.goto('./')
  const bull = page.getByTestId('bull')
  const grass = page.getByRole('button', { name: 'Травичка 1', exact: true })
  await expect(bull).toHaveAccessibleName('Веселий бичок')
  const field = await grass.locator('..').boundingBox()
  if (!field) throw new Error('Missing field')
  const empty = () =>
    page.mouse.click(field.x + field.width * 0.9, field.y + field.height * 0.8)
  await empty()
  await expect(bull).toHaveAccessibleName('Веселий бичок')
  await expect(bull).toHaveAccessibleName('Сумний бичок')
  const original = await grass.boundingBox()
  await grass.click()
  await expect(bull).toHaveAccessibleName('Сумний бичок')
  await empty()
  await expect(bull).toHaveAttribute('aria-busy', 'false')
  await expect(bull).toHaveAccessibleName('Сумний бичок')
  expect(await grass.boundingBox()).toEqual(original)
  await grass.click()
  await expect(bull).toHaveAccessibleName('Веселий бичок')
})
