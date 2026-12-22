import { expect, test } from '@playwright/test'

import { fillLogin, mockCode, saveVideo, signInAsAdmin } from './helpers'

test.afterEach(saveVideo)

test('Accounts page creates a user and rejects a taken login', async ({ page }) => {
  await signInAsAdmin(page)
  await page.getByRole('link', { name: 'Konta' }).click()
  const form = page.getByRole('form', { name: 'Nowe konto' })
  await form.getByLabel('Login').fill('ania')
  await form.getByLabel('Hasło').fill('mock-password-1')
  await form.getByRole('button', { name: 'Załóż konto' }).click()
  await expect(form.getByText('Ten login jest już zajęty.')).toBeVisible()

  await form.getByLabel('Login').fill('nowy')
  await form.getByRole('button', { name: 'Załóż konto' }).click()
  await expect(page.getByRole('row', { name: /^nowy/ })).toBeVisible()
})

test('New admin has to turn on 2FA and save the recovery codes', async ({ page }) => {
  await fillLogin(page, 'new-admin')
  await expect(page).toHaveURL(/account\/totp/)
  await page.getByLabel('Wpisz pierwszy kod z aplikacji').fill(mockCode)
  await page.getByRole('button', { name: 'Włącz' }).click()
  await expect(page.getByRole('listitem')).toHaveCount(10)
  const done = page.getByRole('button', { name: 'Gotowe' })
  await expect(done).toBeDisabled()

  await page.getByText('Mam zapisane kody').click()
  await done.click()
  await expect(page.getByRole('heading', { name: 'Nie masz jeszcze żadnej książki' })).toBeVisible()
})
