import { expect, test } from '@playwright/test'

import { openUnit, saveVideo } from './helpers'

test.afterEach(saveVideo)

test.beforeEach(({ page }) => openUnit(page))

test('Answers are saved while typing', async ({ page }) => {
  const field = page.getByLabel('Ćwiczenie 1, pole 6')
  await field.fill('had forgotten')
  await expect(page.getByText(/^Zapisano/)).toBeVisible()
  await page.reload()
  await expect(field).toHaveValue('had forgotten')
})

test('Answer typed right before leaving the page is not lost', async ({ page }) => {
  const field = page.getByLabel('Ćwiczenie 1, pole 6')
  await field.fill('had lost')
  await page.reload()
  await expect(field).toHaveValue('had lost')
})

test('Answers wait for the connection to come back', async ({ page }) => {
  await page.route('**/answers*', (route) => (route.request().method() === 'PUT' ? route.abort() : route.fallback()))
  await page.getByLabel('Ćwiczenie 1, pole 6').fill('had lost')
  await expect(page.getByText('Nie zapisano, ponawiam')).toBeVisible()
  await page.unroute('**/answers*')
  await expect(page.getByText(/^Zapisano/)).toBeVisible({ timeout: 15_000 })
})

test('Check scores the exercise and explains the mistakes', async ({ page }) => {
  const exercise = page.getByRole('region', { name: 'Ćwiczenie 1' })
  await page.getByLabel('Ćwiczenie 1, pole 6').fill('forgot')
  await exercise.getByRole('button', { name: 'Sprawdź' }).click()
  await expect(exercise.getByText('4/6').first()).toBeVisible()
  await exercise.getByRole('button', { name: 'Pokaż odpowiedź' }).last().click()
  await expect(exercise.getByText('had forgotten')).toBeVisible()
})

test('Recording plays and can be stopped', async ({ page }) => {
  const player = page.getByRole('group').filter({ has: page.getByRole('button', { name: 'Odtwórz' }) })
  await player.getByRole('button', { name: 'Odtwórz' }).first().click()
  await expect(page.getByLabel('Pozycja nagrania').first()).not.toHaveValue('0')
  await page.getByRole('button', { name: 'Zatrzymaj' }).click()
  await expect(page.getByRole('button', { name: 'Zatrzymaj' })).toHaveCount(0)
})
