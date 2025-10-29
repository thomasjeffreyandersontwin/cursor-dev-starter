import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './modules/mm3e-better-attacks/scripts',
  testMatch: ['**/*.playwright.test.mjs', '**/better-attacks.test.mjs', '**/debug-hover.test.mjs', '**/manual-hover-demo.test.mjs', '**/inspect-nightgaunt.mjs', '**/capture-powers.mjs', '**/map-attacks-to-powers.mjs'],
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  
  timeout: 120000,
  
  use: {
    baseURL: 'https://dire-dm-server.moltenhosting.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 30000,
    navigationTimeout: 60000,
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        headless: false,
        launchOptions: {
          slowMo: 50,
        }
      },
    },
  ],

  webServer: undefined,
});






