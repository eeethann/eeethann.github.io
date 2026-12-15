---
title: "An API test suite with schema checks"
summary: "A public suite of API tests in JavaScript, using Playwright's request client and JSON Schemas, against a public sample API. The two defects it found are written up as expected failures."
role: "Personal project, built with an AI coding assistant"
result: "35 tests; run 4 times each, they passed 140 times out of 140"
period: "December 2026"
stack: ["Playwright", "JavaScript", "JSON Schema", "Ajv", "GitHub Actions"]
order: 27
---

## The problem

My other public projects test through the browser. Much of a tester's work happens below the page, at the API, and I wanted a project that shows it: sign-in, reading and writing data, and checking the shape of every response.

## What I built

The code is public: [github.com/eeethann/api-test-suite](https://github.com/eeethann/api-test-suite).

**35 tests against a public sample API.** They run against dummyjson.com and cover sign-in and tokens, reading products, creating, changing and deleting products, and carts.

**Schema checks.** Six JSON Schemas describe what each response must look like. A custom matcher checks a response against its schema, so a missing or mistyped field fails the test even when the status code is correct.

**Polite to the API.** The sample API allows 100 requests every 10 seconds. The suite waits and retries when it is told to slow down, so back-to-back runs do not fail for that reason.

**Defects as expected failures.** The suite found two things that look like defects. A malformed token gets a server error instead of "unauthorised", and the profile of the signed-in user includes the password in plain text. Each has a test that states the correct behaviour and is marked as expected to fail. The run stays green while the defect is open and turns red on the day it is fixed.

**Continuous integration.** GitHub Actions runs the suite on every push and once a week. The workflow stores no secrets and pins every action to an exact commit.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code.

## Result

- All 35 tests pass. Run 4 times each, they passed 140 times out of 140.
- An early version failed when run twice in a row, 29 passes out of 35, because it hit the request limit. Waiting when the API asks for it fixed that, and five runs back to back then passed.
- Breaking one schema on purpose made 8 tests fail, which shows the schema checks are doing real work.
