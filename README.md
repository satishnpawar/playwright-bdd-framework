# 🎭 Playwright BDD Framework
### SpecFlow-style Test Automation with Playwright + Cucumber.js

A production-ready, SpecFlow-inspired test automation framework built with **Playwright** and **Cucumber.js (BDD)**. It follows the **Page Object Model (POM)** pattern and includes a full working test for [SauceDemo](https://www.saucedemo.com).

---

## 📁 Project Structure

```
playwright-bdd-framework/
│
├── features/                    # Gherkin feature files (.feature)
│   └── login.feature            # SauceDemo login scenarios
│
├── step-definitions/            # Step bindings (Given/When/Then)
│   └── loginSteps.js            # Login step definitions
│
├── pages/                       # Page Object Model classes
│   ├── BasePage.js              # Base page with shared Playwright actions
│   ├── LoginPage.js             # SauceDemo Login page
│   └── InventoryPage.js         # SauceDemo Inventory/Products page
│
├── hooks/                       # Cucumber lifecycle hooks
│   └── browserHooks.js          # Before/After scenario browser setup
│
├── config/                      # Framework configuration
│   └── World.js                 # Custom World (shared state per scenario)
│
├── utils/                       # Utilities
│   └── generateReport.js        # HTML report generator
│
├── reports/                     # Test output (auto-created)
│   ├── screenshots/             # Failure screenshots
│   ├── videos/                  # Optional video recordings
│   └── html-report/             # HTML report output
│
├── .env                         # Environment configuration
├── cucumber.js                  # Cucumber runner config
└── package.json
```

---

## ⚙️ SpecFlow → Playwright BDD Mapping

| SpecFlow Concept         | This Framework Equivalent         |
|--------------------------|-----------------------------------|
| `.feature` file          | `features/*.feature`              |
| `[Binding]` class        | `step-definitions/*.js`           |
| `[BeforeScenario]`       | `Before()` in `browserHooks.js`   |
| `[AfterScenario]`        | `After()` in `browserHooks.js`    |
| `ScenarioContext`        | `World.js` (shared `this`)        |
| Page Object              | `pages/*.js` extending `BasePage` |
| `app.config` / settings  | `.env` + `cucumber.js`            |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
npx playwright install --with-deps
```

### 2. Run all tests
```bash
npm test
```

### 3. Run in headed mode (see the browser)
```bash
npm run test:headed
```

### 4. Run specific tags
```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@login and not @negative"
```

### 5. Generate HTML report
```bash
npm run test:report
```

---

## 🌐 Configuration (`.env`)

| Variable      | Default                          | Description                     |
|---------------|----------------------------------|---------------------------------|
| `BROWSER`     | `chromium`                       | `chromium` / `firefox` / `webkit` |
| `HEADLESS`    | `true`                           | `false` to see the browser      |
| `BASE_URL`    | `https://www.saucedemo.com`      | Application base URL            |
| `SLOW_MO`     | `0`                              | ms delay between actions        |
| `TIMEOUT`     | `30000`                          | Default element wait timeout    |
| `TAGS`        | _(empty)_                        | Cucumber tag filter             |
| `RECORD_VIDEO`| `false`                          | Record video of each scenario   |

---

## 🧪 Test Scenarios

### `login.feature`
| Scenario | Tags |
|----------|------|
| Visit SauceDemo site and verify login page | `@smoke @login` |
| Successful login with valid credentials | `@smoke @login` |
| Login fails with invalid credentials | `@login @negative` |
| Login fails with empty credentials | `@login @negative` |
| Login with multiple user types (Scenario Outline) | `@login` |

---

## ➕ Adding New Tests

### 1. Create a feature file
```gherkin
# features/checkout.feature
Feature: Checkout
  Scenario: Complete a purchase
    Given I open the SauceDemo website
    When I enter username "standard_user" and password "secret_sauce"
    ...
```

### 2. Create a Page Object
```js
// pages/CheckoutPage.js
const BasePage = require("./BasePage");
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = { ... };
  }
}
module.exports = CheckoutPage;
```

### 3. Add step definitions
```js
// step-definitions/checkoutSteps.js
const { Given, When, Then } = require("@cucumber/cucumber");
When("I proceed to checkout", async function () { ... });
```

---

## 📊 Reports

After running `npm run test:report`, open:
```
reports/html-report/index.html
```

Screenshots of failed scenarios are automatically captured and embedded in the report.

---

## 🔑 SauceDemo Test Credentials

| Username                | Password       | Behaviour           |
|-------------------------|----------------|---------------------|
| `standard_user`         | `secret_sauce` | ✅ Normal login      |
| `locked_out_user`       | `secret_sauce` | ❌ Account locked   |
| `problem_user`          | `secret_sauce` | ⚠️ UI bugs          |
| `performance_glitch_user` | `secret_sauce` | 🐌 Slow login     |
