import { join } from 'node:path'

import type { Page, TestInfo } from '@playwright/test'
import { expect } from '@playwright/test'

// Test accounts of the mock API (mock/state.mjs).
export const mockPassword = 'mock-password'
export const mockCode = '123456'

export const saveVideo = async ({ page }: { page: Page }, { file, project, retry, title }: TestInfo) => {
  const video = page.video()
  await page.close()
  const spec = file.split('/').at(-1)?.replace('.spec.ts', '')
  const name = `${spec}-${title.replace(/\W+/g, '-')}${retry ? `-retry${retry}` : ''}.webm`
  await video?.saveAs(join(project.outputDir, name))
  await video?.delete()
}

export const fillLogin = async (page: Page, username: string, password = mockPassword) => {
  await page.goto('/login')
  await page.getByLabel('Login').fill(username)
  await page.getByLabel('Hasło').fill(password)
  await page.getByRole('button', { name: 'Dalej' }).click()
}

export const signInAsAdmin = async (page: Page) => {
  await fillLogin(page, 'admin')
  await page.getByLabel('Kod z aplikacji').fill(mockCode)
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await expect(page.getByRole('heading', { name: 'Moje książki' })).toBeVisible()
}

export const openUnit = async (page: Page) => {
  await signInAsAdmin(page)
  await page.getByRole('link', { name: 'Wróć do Unit 3' }).click()
  await expect(page.getByLabel('Ćwiczenie 1, pole 6')).toBeVisible()
}

export const chooseBookAction = async (page: Page, title: string, action: string) => {
  await page.getByRole('button', { name: `Więcej opcji: ${title}` }).click()
  await page.getByRole('menuitem', { name: action }).click()
}
