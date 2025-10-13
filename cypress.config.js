const { defineConfig } = require("cypress");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

module.exports = defineConfig({
  e2e: {
    supportFile: 'cypress/support/e2e.js',
    baseUrl: 'http://localhost:3000',
    env: {
      apiUrl: 'http://localhost:3333',
      allure: true,
      allureReuseAfterSpec: true,
      allureLogGherkin: true,
      allureLogCypress: true,
      allureSkipSteps: "wrap,wait"
    },
    viewportWidth: 1920,
    viewportHeight: 1080,
    setupNodeEvents(on, config) {
      allureWriter(on, config);
      return config;
    },
  },
});