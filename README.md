# Automation Exercise – 26 UI Test Cases

TypeScript + Playwright end-to-end automation project for:
https://www.automationexercise.com/test_cases

## Included
- All 26 official UI test case IDs (TC001–TC026)
- Page Object Model (POM)
- Custom Playwright fixtures
- Dynamic email generation for registration flows
- Environment-based credentials
- HTML report, screenshots, trace and video on failure
- Separate specs grouped by test area

## Prerequisites
- Node.js 20 or later
- VS Code (recommended)
- Windows 10/11, macOS or Linux

## Setup (Windows PowerShell)
```powershell
# Extract ZIP and open the project folder
cd AutomationExercise_26_TestCases

npm install
Copy-Item .env.example .env
npx playwright install chromium
```

Edit `.env` and set `TEST_EMAIL` and `TEST_PASSWORD` to a dedicated account already registered on the practice website. Tests that require an existing account are skipped if TEST_EMAIL is blank.

## Run tests
```bash
npm run typecheck
npm test
npm run test:ui
npm run test:headed
npm run test:debug
npm run test:smoke
npm run report
```

Run groups:
```bash
npm run test:tc01-13
npm run test:tc14-26
```

## Test case mapping
| ID | Scenario | Spec file |
|---|---|---|
| TC001–TC005 | Registration, login, logout | 01-registration-login.spec.ts |
| TC006–TC008 | Contact, Test Cases page, product details | 02-contact-navigation-products.spec.ts |
| TC009–TC013 | Search, subscriptions, add products, quantity | 03-search-subscription-cart.spec.ts |
| TC014–TC016 | Checkout and placing orders | 04-checkout-orders.spec.ts |
| TC017 | Remove product | 03-search-subscription-cart.spec.ts |
| TC018–TC019, TC021 | Categories, brands, reviews | 05-categories-brands-reviews.spec.ts |
| TC020, TC022–TC026 | Cart after login, recommended items, address, invoice, scroll | 06-recommended-address-invoice-scroll.spec.ts |

## Important notes
1. This is a runnable starter suite, but live-site selectors and flows can change. Validate against the current website and adjust locators when needed.
2. Checkout/payment tests use the practice site's demonstration payment form and sample card data. Do not use real payment details.
3. TC002, TC004, TC005, TC016 and TC020 need an existing account configured in `.env`; account-dependent tests are skipped if credentials are absent.
4. TC014 and TC015 create fresh accounts. The suite uses unique email addresses to avoid duplicate-account failures.
5. Tests that create accounts should ideally delete them after execution. If a test fails mid-flow, clean up test accounts from the practice site.
6. Run tests sequentially if several checkout tests interfere with the same browser/session or site state:
   `npx playwright test --workers=1`
7. The public practice site is shared and can be slow or temporarily unavailable. A failed test may be due to the site, network, or changed selectors rather than the framework.
8. This package covers the 26 UI scenarios. API tests and database validation are separate scope and are not represented as part of these 26 UI cases.

## Framework architecture
```text
AutomationExercise_26_TestCases/
├── fixtures/
├── pages/
├── tests/
│   └── ui/
├── utils/
├── playwright.config.ts
├── package.json
└── tsconfig.json
```
