import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:3101',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --port 3101',
    url: 'http://localhost:3101/en',
    reuseExistingServer: false,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
});
