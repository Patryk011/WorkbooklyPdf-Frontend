import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import { expect, test } from '@playwright/test'

import { chooseBookAction, saveVideo, signInAsAdmin } from './helpers'

const bookFolder = 'demo/everyday-english'
const bookFiles = readdirSync(bookFolder).map((name) => join(bookFolder, name))

test.afterEach(saveVideo)

test.beforeEach(({ page }) => signInAsAdmin(page))

test('Add book waits for every file the config needs', async ({ page }) => {
  const books = page.getByRole('heading', { level: 2 })
  await expect(books.first()).toBeVisible()
  const count = await books.count()
  await page.getByRole('button', { name: 'Dodaj książkę' }).click()
  const dialog = page.getByRole('dialog')
  const fileInput = dialog.locator('input[type=file]')
  const submit = dialog.getByRole('button', { name: 'Dodaj książkę' })

  await fileInput.setInputFiles(bookFiles.filter((name) => !name.endsWith('.mp4')))
  await expect(dialog.getByText(/Config wymaga plików, których tu nie ma/)).toBeVisible()
  await expect(submit).toBeDisabled()

  await fileInput.setInputFiles(bookFiles)
  await submit.click()
  await expect(dialog).toHaveCount(0)
  await expect(books).toHaveCount(count + 1)
})

test('Delete book requires its title', async ({ page }) => {
  await chooseBookAction(page, 'English B1+ Workbook', 'Usuń książkę')
  const submit = page.getByRole('button', { name: 'Usuń na zawsze' })
  const confirmation = page.getByLabel('Żeby usunąć, wpisz tytuł książki')
  await confirmation.fill('English B1+')
  await expect(submit).toBeDisabled()

  await confirmation.fill('English B1+ Workbook')
  await submit.click()
  await expect(page.getByRole('heading', { name: 'English B1+ Workbook' })).toHaveCount(0)
})

test('Backup of the answers can be restored', async ({ page }, testInfo) => {
  const download = page.waitForEvent('download')
  await chooseBookAction(page, 'English B1+ Workbook', 'Pobierz kopię odpowiedzi')
  const backup = testInfo.outputPath('backup.json')
  await (await download).saveAs(backup)

  await chooseBookAction(page, 'English B1+ Workbook', 'Przywróć z kopii')
  await page.getByRole('dialog').locator('input[type=file]').setInputFiles(backup)
  await page.getByRole('button', { name: 'Przywróć', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
