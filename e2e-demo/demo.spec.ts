import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import { expect, test } from '@playwright/test'

test('Visitor adds the sample book and fills it in without a login', async ({ page }, testInfo) => {
  const apiCalls: Array<string> = []
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.startsWith('/api/')) {
      apiCalls.push(request.url())
    }
  })

  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Everyday English' })).toBeVisible()

  const downloading = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Pobierz przykładową książkę (ZIP)' }).click()
  const zip = testInfo.outputPath('book.zip')
  await (await downloading).saveAs(zip)
  execFileSync('unzip', ['-q', zip, '-d', testInfo.outputPath()])
  const folder = testInfo.outputPath('travel-english')

  await page.getByRole('button', { name: 'Dodaj książkę' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('input[type=file]').setInputFiles(readdirSync(folder).map((name) => join(folder, name)))
  await dialog.getByRole('button', { name: 'Dodaj książkę' }).click()
  await expect(dialog).toBeHidden()

  const book = page.getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'Travel English' }) })
  await book.getByRole('link').click()
  const firstField = page.getByLabel(/^Ćwiczenie 1, pole 1\b/)
  await firstField.fill('flew')
  await expect(page.getByText(/^Zapisano/)).toBeVisible()

  await page.reload()
  await expect(firstField).toHaveValue('flew')
  await page
    .getByRole('region', { name: 'Ćwiczenie 1' })
    .getByRole('button', { name: /Sprawdź/ })
    .click()
  await expect(page.getByText('1/4').first()).toBeVisible()

  await page.getByRole('button', { name: 'Następna strona' }).click()
  await page.getByRole('button', { name: 'Odtwórz' }).first().click()
  await page.waitForFunction(() => [...document.querySelectorAll('audio')].some(({ currentTime }) => currentTime > 0.3))

  await page.goto('./')
  await page.getByRole('button', { name: 'Więcej opcji: Travel English' }).click()
  await page.getByRole('menuitem', { name: 'Usuń książkę' }).click()
  await dialog.getByLabel('Żeby usunąć, wpisz tytuł książki').fill('Travel English')
  await dialog.getByRole('button', { name: 'Usuń na zawsze' }).click()
  await expect(book).toBeHidden()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Everyday English' })).toBeVisible()
  await expect(book).toBeHidden()

  expect(apiCalls).toEqual([])
})
