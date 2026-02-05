# Cypress E‑commerce Automation

Short demo Cypress test suite for an example e‑commerce site. Contains end-to-end tests, page objects, and example API tests.

**Tech:** Cypress (v15), mochawesome reporter, Node.js

**Quick start**

Prerequisites:
- Node.js (16+ recommended)

Install:
```bash
npm install
```

Run tests (headed):
```bash
npm run cypress:open
```

Run tests (CI/headless):
```bash
npm run cypress:run
```

View reports:
- Test artifacts (mochawesome HTML) are generated under `reports/` when configured.

Repository notes
- Remove generated folders (`node_modules/`, `reports/`, `cypress/screenshots/`) before committing.
- Add secrets to a local `.env` file (not checked in). See `.gitignore`.

What to highlight in interviews
- E2E tests coverage and page-object organization under `cypress/e2e` and `cypress/pages`.
- Use of custom commands in `cypress/support/commands.js`.
- Reporter integration with `cypress-mochawesome-reporter`.

Want me to add a sample CI workflow (GitHub Actions) to run these tests on push? Reply "yes" and I will add it.
