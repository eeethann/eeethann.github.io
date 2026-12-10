---
title: "An automated test and monitoring framework"
summary: "A Playwright framework that replaced manual verification of four web applications and sorts each failure into application or infrastructure."
role: "I led the construction of the framework"
result: "1,600+ checks running across 4 applications"
period: "February 2024 to present"
stack: ["Playwright", "JavaScript", "Node.js", "Allure", "Jira", "Bitbucket Pipelines"]
order: 10
---

## The problem

The applications were verified by hand. <mark>TODO: say what that looked like before: who did the checking, how often, and what went wrong or got missed.</mark>

## What I built

I led the construction of an automated monitoring and test framework. It runs 1,600+ checks across 4 applications, and it classifies each failure as an application problem or an infrastructure problem.

The end-to-end UI tests are written with Playwright in JavaScript. They cover a sales CRM and an HOA management application, among others. I write the specs with page objects, fixtures, reusable helpers and test data factories, select elements by test ID, and log in through Auth0 with a saved session.

I also designed how the framework is organised:

- **Two suites.** Tests are tagged `@stable` or `@sprint`.
- **Criticality tiers** from C0 to C2.
- **A promotion workflow.** A test moves from dev to stable to core. Each test case has an ID and is tracked in Jira as a story, with sub-tasks for the dev build and the two pull-request stages.
- **Conventions** for folder structure and test IDs.

The test cases cover features such as creating and deleting records, form validation, navigation, role-based access and email notifications.

## Moving off the earlier tool

The tests used to live in a vendor's test tool. I moved them to Playwright, which included writing a converter that turns the old tool's JSON into Playwright specs. I also compared building the framework in-house against buying a commercial testing tool.

## Keeping it usable by a team

I wrote the standards, the runbooks and the known-issue registry the team uses for automated testing, and the onboarding documents for an outside vendor. I organise and run the team's weekly Playwright meeting.

Results are reported through Allure, with history and a promotion dashboard, a custom results dashboard, and alerts to Slack.

## My role

I led the construction of the framework, and I build and maintain its end-to-end tests. <mark>TODO: say who else worked on it and what they did.</mark>

## Result

1,600+ checks now run across 4 applications in place of manual verification. <mark>TODO: add any other outcome you can state exactly, such as defects caught before release. Leave it out if you have no figure.</mark>
