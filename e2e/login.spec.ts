import { expect, test } from '@playwright/test'

import { fillLogin, mockCode, saveVideo, signInAsAdmin } from './helpers'

test.afterEach(saveVideo)

test('Login asks an admin for the code and rejects a wrong one', async ({ page }) => {
  await fillLogin(page, 'admin')
  await page.getByLabel('Kod z aplikacji').fill('999999')
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await expect(page.getByRole('alert')).toHaveText('Kod jest niepoprawny albo już wygasł.')

  await page.getByLabel('Kod z aplikacji').fill(mockCode)
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await expect(page.getByRole('heading', { name: 'Moje książki' })).toBeVisible()
})

test('Login explains a wrong password and a locked account', async ({ page }) => {
  await fillLogin(page, 'ania', 'wrong-password')
  await expect(page.getByText('Niepoprawny login lub hasło.')).toBeVisible()

  await fillLogin(page, 'tomek')
  await expect(page.getByText(/Konto jest zablokowane do/)).toBeVisible()
})

test('Login brings the user back to the page they asked for', async ({ page }) => {
  await page.goto('/admin/users')
  await expect(page).toHaveURL(/\/login/)
  await page.getByLabel('Login').fill('admin')
  await page.getByLabel('Hasło').fill('mock-password')
  await page.getByRole('button', { name: 'Dalej' }).click()
  await page.getByLabel('Kod z aplikacji').fill(mockCode)
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await expect(page.getByRole('heading', { name: 'Konta' })).toBeVisible()
})

test('Demo account opens the sample book without editing', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: 'Wejdź na konto demo' }).click()
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Dodaj książkę' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Konta' })).toHaveCount(0)
})

test('Logout closes the session', async ({ page }) => {
  await signInAsAdmin(page)
  await page.getByRole('button', { name: 'admin' }).click()
  await page.getByRole('menuitem', { name: 'Wyloguj się' }).click()
  await expect(page).toHaveURL(/\/login/)
  await page.goto('/books')
  await expect(page).toHaveURL(/\/login/)
})
