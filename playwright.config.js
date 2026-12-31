const { defineConfig } = require('@playwright/test');



/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 40*1000,
  use: {
    actionTimeout : 10*1000,
    navigationTimeout : 30*1000,
  },
  expect:{
    timeout:5000
  },
  reporter:'html',
 
  use: {
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'retain-on-failure'
  },

  
  
});


