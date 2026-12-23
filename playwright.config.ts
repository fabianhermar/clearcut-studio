import { defineConfig, devices } from '@playwright/test';

// E2E_TARGET=workers runs the suite against the Cloudflare build in the local Workers runtime
const onWorkers = process.env.E2E_TARGET === 'workers';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 2,
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }], ['github']]
    : 'list',
  use: {
    baseURL: 'http://localhost:3099',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: process.env.CI
        ? { ...devices['Desktop Chrome'] }
        : { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
  webServer: {
    command: onWorkers
      ? 'pnpm exec opennextjs-cloudflare preview --port 3099'
      : 'pnpm exec next start -p 3099',
    url: 'http://localhost:3099/es',
    reuseExistingServer: false,
    timeout: 60000,
  },
});
