# StaffSphere Playwright Framework

This repository contains the Playwright/TypeScript framework scaffold for the StaffSphere demo application. The observed application is frontend-only and stores demo session and employee data in browser `localStorage`.

## Folder structure

| Folder | Purpose |
|---|---|
| `pages/` | Page Object Model classes for the application routes and shared shell. Locators and page actions live here. |
| `tests/` | Playwright specs. Existing starter specs are preserved alongside StaffSphere application tests. |
| `fixtures/` | Typed Playwright fixtures that provide reusable page objects and an opt-in authenticated dashboard fixture. |
| `test-data/` | Typed, generated test records. Employee data is synthetic and uses the reserved `.invalid` email domain. |
| `utils/` | Reusable workflows shared by fixtures and tests, such as environment-backed sign-in. |
| `config/` | Environment loading and validated runtime configuration. Browser projects and report settings remain in the root Playwright config. |
| `specs/` | Test plans and scenario documentation. |

## Environment

Copy `.env.example` to `.env` and set `STAFFSPHERE_EMAIL` and `STAFFSPHERE_PASSWORD` to the approved demo/test account. `.env` is ignored by Git. Credentials are required only when an authenticated fixture or sign-in helper is used; they are never given a source-code fallback.

`STAFFSPHERE_BASE_URL` is optional and defaults to `https://staffsphere-three.vercel.app`.

## Browser and report commands

- `npm test` — run Playwright tests on the configured Chromium desktop project.
- `npm run test:desktop` / `npm run test:chromium` — run Chromium desktop tests.
- `npm run test:headed` / `npm run test:ui` — run tests headed or in Playwright UI mode.
- `npm run typecheck` — type-check the framework and tests.
- `npm run report:html` — open the Playwright HTML report.
- `npm run report:allure:generate` — generate the Allure report from `allure-results`.
- `npm run report:allure:open` — open the generated Allure report.

Playwright writes screenshots, videos, and traces for failed tests. The configured HTML and Allure reporters run together; generated reports and result folders are ignored by Git.

## Safety and scope

Use synthetic data and isolated browser contexts for any test that creates, edits, deletes, or resets employee records. The demo has no connected API or database, and its simulated login/reset flows do not validate production authentication or email delivery.
