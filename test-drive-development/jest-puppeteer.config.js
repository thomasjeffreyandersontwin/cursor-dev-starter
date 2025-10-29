/**
 * Puppeteer configuration for Jest tests
 * This will launch a browser and navigate to your FoundryVTT instance
 */

module.exports = {
  launch: {
    headless: false, // Set to true for CI/CD, false to see the browser
    slowMo: 50, // Slow down operations by 50ms so you can see what's happening
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage'
    ],
    defaultViewport: {
      width: 1920,
      height: 1080
    }
  },
  browserContext: 'default',
  server: {
    // If you need to start a local server
    // command: 'npm run start',
    // port: 30000,
    // launchTimeout: 10000,
  }
};

