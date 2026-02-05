const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env:{
    dev:{
    url: "https://rahulshettyacademy.com"
   }
  },
  reporter: 'cypress-mochawesome-reporter',
  retries:{
    runMode: 2,
    openMode: 0
  },
  e2e: {
    setupNodeEvents(on, config) {
      // register mochawesome reporter plugin
      try {
        require('cypress-mochawesome-reporter/plugin')(on);
      } catch (e) {
        // if the package isn't installed, leave a clear error for the runner
        // (installation step will add the dependency)
        // eslint-disable-next-line no-console
        console.error('cypress-mochawesome-reporter plugin not found. Run `npm install --save-dev cypress-mochawesome-reporter`.');
      }
      return config;
    },
    specPattern: "cypress/e2e/**/*.js",
  },
});
