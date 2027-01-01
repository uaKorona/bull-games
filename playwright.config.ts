import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4180/bull-games/'
export default defineConfig({
  testDir: 'e2e',
  use: { baseURL, browserName: 'chromium', hasTouch: true },
  webServer: [
    {
      command: 'npm run preview -- --host 127.0.0.1 --port 4180 --strictPort',
      url: baseURL,
    },
    {
      command: 'node e2e/preview.ts',
      url: 'http://127.0.0.1:4182/bull-games/',
    },
  ],
})
