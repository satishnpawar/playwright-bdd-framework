// cucumber.js — Cucumber configuration (SpecFlow equivalent: cucumber.json / app.config)

module.exports = {
  default: {
    // Feature files location
    paths: ["features/**/*.feature"],

    // Step definitions & hooks
    require: [
      "hooks/browserHooks.js",    // Before/After hooks (launch & close browser)
      "step-definitions/**/*.js"  // All step definition files
    ],

    // Reporter format
    format: [
      "progress-bar",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html"
    ],

    // Parallel workers (set >1 for parallel execution)
    parallel: 1,

    // Tags filter (override via CLI: npm run test:tags -- "@smoke")
    tags: process.env.TAGS || "",

    // World parameters (global config passed into World)
    worldParameters: {
      browser: process.env.BROWSER || "chromium",
      headless: process.env.HEADLESS !== "false",
      baseUrl: process.env.BASE_URL || "https://www.saucedemo.com",
      slowMo: parseInt(process.env.SLOW_MO || "0"),
      timeout: parseInt(process.env.TIMEOUT || "30000")
    }
  }
};
