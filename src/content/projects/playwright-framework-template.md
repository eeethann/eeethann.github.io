---
title: "A Playwright framework template"
summary: "A public starting point for a Playwright test framework in TypeScript: page objects, fixtures, tagged suites, accessibility checks, and a script that decides when a new test is steady enough to join the stable suite."
role: "Personal project, built with an AI coding assistant"
result: "28 tests against a public demo shop; run 5 times in a row, every run of every test passed"
period: "December 2026"
stack: ["Playwright", "TypeScript", "axe-core", "Allure", "GitHub Actions"]
order: 26
---

## The problem

The framework I built at work cannot be shown, because it belongs to my employer. I wanted a public project that shows the same structure: how tests are sorted into suites, how a new test earns its place, and what the pipeline runs and when. None of my employer's code or data is in it.

## What I built

The code is public: [github.com/eeethann/playwright-framework-template](https://github.com/eeethann/playwright-framework-template). The [latest test report](https://eeethann.github.io/playwright-framework-template/) is published from each run.

**A working suite.** 28 tests against the public demo shop at saucedemo.com, covering sign-in, the product list, the cart, checkout and accessibility.

**Two suites.** The stable suite holds 26 tests and blocks a merge when it fails. The sprint suite holds new tests and tests for work in progress. It runs and reports, and blocks nothing.

**Tags that are checked.** Every test carries one suite tag and one criticality tag from C0 to C2. A script reads the test list and fails the pipeline if a test is missing a tag, has two, or sits in the wrong folder.

**A promotion script.** It runs a sprint test 10 times with no retries. A test that passes all 10 is ready to move to the stable suite, and the script can move the file and change its tag.

**Page objects, fixtures and a data factory.** Sign-in happens once and is reused. A fixture fills the cart directly so that cart and checkout tests do not click through the shop first. Expected totals are worked out in whole cents.

**Accessibility checks.** The suite scans pages with axe-core against the WCAG rules.

**Continuous integration.** GitHub Actions runs the type check, the tag check and the C0 tests first, then the stable and sprint suites, then publishes an Allure report. The workflow stores no secrets and pins every action to an exact commit.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code.

## Result

- Run 5 times in a row, the suite passed every time: 141 passes out of 141, counting the sign-in step.
- Changing the tax rate in the expected totals on purpose made 2 checkout tests fail, which shows those tests check what they claim to.
- The promotion script reported one sprint test ready after 10 passes out of 10. It reported the other not ready, correctly: that test documents a known defect in the demo shop.
- The accessibility scan of the product list found no WCAG violations.
