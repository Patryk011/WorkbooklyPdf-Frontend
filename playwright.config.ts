import { defineConfig, devices } from '@playwright/test'

const isCi = !!process.env.CI
const appPort = 4173
const apiPort = 8098

const launchOptions = { slowMo: isCi ? 250 : 0 }

const project = (name: string, device: string) => ({
  name,
  outputDir: `test-results/${name}`,
  use: { ...devices[device], viewport: { width: 1440, height: 1024 } },
})

export default defineConfig({
  testDir: 'e2e',
  globalTeardown: './e2e/globalTeardown.ts',
  // PDF pages render slowly on a busy machine.
  expect: { timeout: 10_000 },
  forbidOnly: isCi,
  fullyParallel: true,
  retries: isCi ? 2 : 0,
  reporter: isCi ? [['list'], ['junit', { outputFile: 'test-results/junit.xml' }]] : 'list',
  use: {
    baseURL: `http://localhost:${appPort}`,
    launchOptions,
    locale: 'pl-PL',
    timezoneId: 'Europe/Warsaw',
    trace: 'on-first-retry',
    video: 'on',
  },
  projects: [
    project('chromium', 'Desktop Chrome'),
    {
      ...project('firefox', 'Desktop Firefox'),
      use: {
        ...project('firefox', 'Desktop Firefox').use,
        // CI has no sound device, and Firefox refuses to play aloud without one.
        launchOptions: { ...launchOptions, firefoxUserPrefs: { 'media.default_volume': '0.0' } },
      },
    },
    project('webkit', 'Desktop Safari'),
  ],
  webServer: [
    {
      command: 'node mock/server.mjs',
      env: { MOCK_PORT: String(apiPort) },
      reuseExistingServer: false,
      url: `http://localhost:${apiPort}/api/me`,
    },
    {
      command: `pnpm exec vite preview --port ${appPort} --strictPort`,
      env: { API_URL: `http://localhost:${apiPort}` },
      reuseExistingServer: false,
      url: `http://localhost:${appPort}`,
    },
  ],
})
