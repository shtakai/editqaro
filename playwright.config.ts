import { defineConfig } from '@playwright/test'
import * as path from 'path'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  retries: 1,
  reporter: 'list',
  use: {
    screenshot: 'on',
    video: 'retain-on-failure',
  },
})
