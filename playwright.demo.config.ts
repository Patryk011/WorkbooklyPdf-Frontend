import { defineConfig, devices } from '@playwright/test'

const port = 4174
// The demo lives in a subfolder of github.io, so it is tested in one too.
const url = `http://localhost:${port}${process.env.DEMO_BASE ?? '/demo-site/'}`

// Needs pnpm demo:build with the same base.
export default defineConfig({
  testDir: 'e2e-demo',
  outputDir: 'test-results/demo',
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: url,
    locale: 'pl-PL',
    trace: 'on-first-retry',
    viewport: { width: 1440, height: 1024 },
  },
  webServer: {
    command: `pnpm demo:preview --port ${port} --strictPort --base ${new URL(url).pathname}`,
    reuseExistingServer: false,
    url,
  },
})
