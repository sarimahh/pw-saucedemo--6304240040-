# Playwright SauceDemo

![Playwright Tests](https://github.com/sarimahh/pw-saucedemo--6304240040-/actions/workflows/playwright.yml/badge.svg)

## Cara Menjalankan Test di Lokal

```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/workflows/playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── checkout.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
└── package.json
```
