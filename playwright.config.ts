import { defineConfig, devices } from '@playwright/test';

import { reviewArtifactsDirectory } from './tests/e2e/signal-lens-review-artifacts';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:3101',
    trace: 'retain-on-failure',
  },
  snapshotPathTemplate: `${reviewArtifactsDirectory}/{arg}{ext}`,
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
