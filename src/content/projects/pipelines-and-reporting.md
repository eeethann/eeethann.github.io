---
title: "Post-deployment checks and test health reports"
summary: "Pipelines that verify each application after it is deployed, moved from Bitbucket Pipelines runners to Harness, with trend reports published for leadership."
role: "I built the pipelines and the reporting"
period: "February 2024 to present"
stack: ["Bitbucket Pipelines", "Harness", "AWS S3", "AWS CloudFront", "Doppler", "Microsoft Entra ID"]
order: 20
---

## The problem

<mark>TODO: say what happened after a deployment before these pipelines existed, and why the pipelines had to move to Harness.</mark>

## What I built

**Checks after every deployment.** I built pipelines that verify each application once it has been deployed.

**A move to Harness.** I migrated the deployment pipelines from Bitbucket Pipelines runners to Harness. The new pipelines lock an environment while a run is using it, so two runs at the same time do not interfere with each other.

**Reports leadership can open.** I publish test health reports, with trend history, to AWS S3 and CloudFront.

**Dedicated test accounts.** I created and tested logins for 14 dedicated Microsoft Entra single sign-on accounts, and verified that each one has the access its role should have.

**Secrets kept out of the code.** Credentials and environment configuration are managed through a secrets manager, Doppler, and never stored in source control.

## My role

I built the pipelines, did the migration and set up the reporting. <mark>TODO: say who else was involved, if anyone.</mark>

## Result

<mark>TODO: no result was supplied for this project. Add one if you can state it exactly, for example how soon after a deployment a problem is now caught. Otherwise delete this section.</mark>
