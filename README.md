# Playwright + TypeScript Automation Framework

A UI test automation framework built with **Playwright** and **TypeScript**, demonstrating the patterns I use in production SDET work: Page Object Model, custom fixtures, data-driven tests, parallel cross-browser execution, and CI integration.

The suite runs against [SauceDemo](https://www.saucedemo.com), a public practice e-commerce site.

## What's inside

| Area | Implementation |
| --- | --- |
| Design pattern | Page Object Model (`src/pages`) — locators and actions live with the page, specs stay declarative |
| Fixtures | Custom Playwright fixtures (`src/fixtures`) inject ready-to-use page objects into every test |
| Test data | Centralised, typed data modules (`src/data`) driving data-driven login scenarios |
| Execution | Fully parallel, cross-browser (Chromium, Firefox, WebKit), retries + traces/videos/screenshots on failure |
| CI | GitHub Actions workflow (`.github/workflows`) runs the suite on every push and pull request and uploads the HTML report |
| Configuration | Environment-aware `playwright.config.ts` (base URL override via `BASE_URL`, CI-specific workers/retries) |

## Test coverage

- **Login** — valid logins for multiple demo accounts (data-driven), locked-out user, wrong password, empty-field validation
- **Cart & checkout** — add multiple items, cart badge counts, end-to-end checkout with order confirmation
- **Inventory** — product sorting (price low → high)

## Run it

```bash
npm install
npx playwright install
npm test            # headless, all browsers
npm run test:headed # watch it run
npm run report      # open the HTML report
```

## About

Built by **Sai Lavanya** — Lead SDET (12+ years) specialising in test automation framework architecture, API automation, and CI/CD-integrated quality gates.

- Portfolio: https://github.com/sailavanya-sdet
- LinkedIn: https://www.linkedin.com/in/sai-lavanya-262660246
