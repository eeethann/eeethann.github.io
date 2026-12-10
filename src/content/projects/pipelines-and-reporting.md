---
title: "Post-deployment checks and test health reports"
summary: "Pipelines that verify each application after it is deployed, moved from Bitbucket Pipelines runners to Harness, with trend reports published for leadership."
role: "I built the pipelines and the reporting. The Playwright side was mine alone"
result: "Regression can run every sprint, where it ran 2 and 3 times a year"
period: "February 2024 to present"
stack: ["Bitbucket Pipelines", "Harness", "AWS S3", "AWS CloudFront", "Doppler", "Microsoft Entra ID"]
order: 20
---

## The problem

The tests were hosted in Bitbucket and ran through Bitbucket Pipelines. A full regression was run only a few times a year: 2 times for one CRM and 3 for the other.

## What I built

**Checks after every deployment.** I built pipelines that verify each application once it has been deployed.

**A move to Harness.** I migrated the deployment pipelines from Bitbucket Pipelines runners to Harness. The code is still hosted in Bitbucket, and Harness now has the pipeline runners. The new pipelines lock an environment while a run is using it, so two runs at the same time do not interfere with each other.

**Reports leadership can open.** I publish test health reports, with trend history, to AWS S3 and CloudFront.

**Dedicated test accounts.** I created and tested logins for 14 dedicated Microsoft Entra single sign-on accounts, and verified that each one has the access its role should have.

**Secrets kept out of the code.** Credentials and environment configuration are managed through a secrets manager, Doppler, and never stored in source control.

## My role

I built the pipelines, did the migration and set up the reporting. For the Playwright work it was just me.

## Result

A project status review reports that regression can now run every sprint. Before, a full run happened 2 times a year for one CRM and 3 times a year for the other.
