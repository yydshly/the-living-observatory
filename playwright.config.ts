import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:3101',
    trace: 'retain-on-failure',
  },
  snapshotPathTemplate:
    '{testDir}/../../.superpowers/sdd/2026-07-25-signal-lens-visual-lab-plan/review-artifacts/{arg}{ext}',
  webServer: {
    command: 'npm run build && node scripts/serve-static.mjs',
    url: 'http://localhost:3101',
    reuseExistingServer: false,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
});
