# QA Automation Assessment
**Submitted by:** Freia Dumandan

## Overview

This project contains automated UI and API tests developed using Playwright and TypeScript as part of the QA Automation Assessment.
---

## Installation

1. Install project dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Test Suite

Run all tests:

```bash
npx playwright test
```

Run UI login tests:

```bash
npx playwright test tests/login.spec.ts
```

Run cart tests:

```bash
npx playwright test tests/cart.spec.ts
```

Run API tests:

```bash
npx playwright test tests/api.spec.ts
```

View the HTML report:

```bash
npx playwright show-report
```

---

## Tools Used

- **Playwright** – for both UI and API automation testing.
- **TypeScript** – for type safety and improved code readability.
- **Node.js / npm** – for project and dependency management.

I chose Playwright because it supports both browser automation and API testing in a single framework, allowing the project to remain simple and maintainable.

---

## UI vs API Test Coverage

### UI Tests

The following scenarios were automated through the UI:

- Valid user login
- Locked-out user login
- Add item to cart
- Complete checkout flow

These scenarios were tested through the UI because they validate the application's user-facing workflows and ensure that users can successfully complete common actions.

### API Tests

The following CRUD operations were automated:

- Create object (POST)
- Retrieve object (GET)
- Update object (PUT)
- Delete object (DELETE)
- Verify the deleted object can no longer be retrieved

These were tested at the API layer because API tests are faster, more reliable, and directly validate the application's backend functionality without requiring browser interaction.

---

## Improvements with More Time

Given more time, I would:

- Refactor repeated UI steps (such as login) into reusable helper functions or Page Object Models.
- Add more negative test scenarios and edge cases.
- Add additional assertions for API responses.
- Configure and validate the test suite across multiple browsers.

---

## AI Usage

AI was used as a learning aid while completing this assessment.

Specifically, I used AI to:
- Understand Playwright syntax and best practices.
- Review code structure and improve readability.
- Validate my approach to assertions and test design.

All AI-generated suggestions were reviewed, tested, and modified where necessary. The final implementation and test decisions were validated through execution and reflect my understanding of the solution.