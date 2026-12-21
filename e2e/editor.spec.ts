import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

import { chooseBookAction, saveVideo, signInAsAdmin } from './helpers'

const drag = async (page: Page, from: [number, number], to: [number, number]) => {
  await page.mouse.move(...from)
  await page.mouse.down()
  await page.mouse.move(...to, { steps: 4 })
  await page.mouse.up()
}

test.afterEach(saveVideo)

test.beforeEach(async ({ page }) => {
  await signInAsAdmin(page)
  await chooseBookAction(page, 'English B1+ Workbook', 'Edytuj pola i odpowiedzi')
  await page.getByRole('link', { name: /^1\.3/ }).click()
  await expect(page.getByRole('button', { name: 'Pole 1.3', exact: true })).toBeVisible()
})

test('Editor moves a field with the mouse', async ({ page }) => {
  const left = page.getByLabel('Od lewej krawędzi')
  await expect(left).toHaveValue('0,179')
  const box = (await page.getByRole('button', { name: 'Pole 1.3', exact: true }).boundingBox())!
  await drag(page, [box.x + 40, box.y + 10], [box.x + 78, box.y + 10])
  await expect(left).toHaveValue('0,229')
})

test('Editor draws a field and saves a new version', async ({ page }) => {
  await page.getByRole('button', { name: 'Rysuj pole' }).click()
  await drag(page, [400, 900], [520, 930])
  await expect(page.getByRole('heading', { name: 'Pole 3.5' })).toBeVisible()
  await page.getByLabel('Poprawna odpowiedź 1').fill('nowa')
  await page.getByRole('button', { name: 'Zapisz jako wersję 5' }).click()
  await expect(page.getByRole('button', { name: 'Zapisz jako wersję 6' })).toBeVisible()

  await page.getByRole('button', { name: 'Wersja 5' }).click()
  await page.getByRole('menuitem', { name: /^Wersja 4/ }).click()
  await expect(page.getByRole('button', { name: 'Wszystkie 13' })).toBeVisible()
})

test('Editor warns before unsaved changes are lost', async ({ page }) => {
  await page.getByLabel('Poprawna odpowiedź 1').fill('zmiana')
  await page.getByRole('button', { name: 'Moje książki' }).click()
  await page.getByRole('button', { name: 'Wróć do edycji' }).click()
  await expect(page.getByLabel('Poprawna odpowiedź 1')).toHaveValue('zmiana')

  await page.getByRole('button', { name: 'Moje książki' }).click()
  await page.getByRole('button', { name: 'Odrzuć zmiany' }).click()
  await expect(page.getByRole('heading', { name: 'Moje książki' })).toBeVisible()
})
