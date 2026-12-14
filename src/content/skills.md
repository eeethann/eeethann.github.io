## Test automation

- **Playwright** with JavaScript (CommonJS) and Node.js: end-to-end specs, page objects, fixtures, reusable test helpers, test data factories and role-based test flows. Also an early pilot skeleton in TypeScript.
- **Stable selectors:** `getByTestId()` and test ID conventions.
- **Authenticated test flows:** `storageState` and Auth0 login.
- **Framework architecture:** a two-suite model (`@stable` and `@sprint` tags), criticality tiers (C0 to C2), folder structure and flaky-test triage.
- **Test process design:** a promotion workflow (dev, then stable, then core), test standards and vendor onboarding documentation.
- **Tool migration:** moving tests from a legacy vendor tool to Playwright, including a JSON-to-spec converter and a build-versus-buy comparison of commercial alternatives.

## Web3 and dapp testing

From a personal project, the [dapp test kit](/projects/dapp-test-kit/):

- **Wallet flows in Playwright with TypeScript:** connecting, switching networks, approving and sending transactions, and the cases where the person rejects, speeds up or cancels.
- **A mock wallet** injected into the page, and the real MetaMask extension driven with dAppwright.
- **A local chain per test worker** with Foundry's anvil, reset before every test, with control over when blocks are produced.
- **Small Solidity contracts** for the sample dapp, and reading chain state from tests with viem.

## Debugging and defect analysis

- Playwright Inspector, trace and report review, and telling test failures apart from application failures.
- Browser inspection through an MCP server: DOM and selector discovery and test code generation.
- Manual and regression testing, hotfix validation, reproducing defects, investigating root causes and documenting actionable bugs.
- Breaking down Jira test instructions into test cases for sprint testing.

## AI-assisted testing

- Claude Code prompts and `CLAUDE.md` rule files.
- Playwright MCP server setup, and Playwright's Planner, Generator and Healer agents.
- Glean, and pulling stand-up updates from Jira and Microsoft 365 through connectors.

## CI/CD and reporting

- **Bitbucket Pipelines:** YAML configuration, cron runs, artifacts and repository variables for secrets.
- **GitHub Actions:** on a personal project, test workflows with a published Allure report, read-only tokens, actions pinned to exact commits and Dependabot updates.
- **Reporting:** Allure with history and a promotion dashboard, Playwright HTML reports, a custom React/HTML results dashboard and Slack webhook alerts.
- **Harness:** moving deployment pipelines over from Bitbucket Pipelines.
- **AWS S3 and CloudFront:** publishing test health reports with trend history.
- **Secrets handling:** `.env` files, a central credentials module and Doppler.

## Git and version control

- Branching strategy with separate stable and development test branches.
- Cherry-picking a single spec onto a clean branch to fix a polluted pull request.
- Recovering from a reversed merge with a hard reset, and clearing stale lock files.
- GitKraken workflows.

## SQL and databases

- **T-SQL on SQL Server:** de-duplicating with `ROW_NUMBER()` and `DISTINCT`, reconciling count mismatches (including the `NOT IN` with `NULL`s trap) and repairing broken `UPDATE` statements.
- **Safe data scripts:** idempotent seed scripts with `NOT EXISTS` guards, uncommitted transactions, rowcount checks and soft-delete handling.
- **SQLite:** logging for a personal Python project.

## Development environment and Linux

- WSL2 and Ubuntu with VS Code: Remote-WSL server failures, and proxy and mirrored-networking fixes.
- Windows-native Node.js and Playwright setup for onboarding.
- Raspberry Pi 5: headless OS flashing, SSH keys, VS Code Remote-SSH, systemd services and Tailscale.
- Installing Ubuntu from a bootable USB, and PowerShell.

## Scripting and side projects

- **Python:** a Polymarket and Kalshi scanner on a Raspberry Pi 5, with SQLite, a systemd service and a report script.
- **Google Apps Script:** a generated accounting spreadsheet for my own small business.
- **WordPress:** a golf outing event site, including fixes to Gutenberg block HTML and CSS.
- **Node.js:** generating Word documents with the `docx` library.

## Explored or designed, not yet built

- **Pipelines and reporting:** AWS CodePipeline and CodeBuild, Currents.dev and Grafana.
- **Mobile testing:** Appium with BrowserStack.
- **API projects:** an eBay bot using the Claude API, a Twilio on-call triage line, and reverse-engineering site APIs from HAR captures.
- **Video automation:** a short-form pipeline with FFmpeg, FastAPI, a SQLite state machine, n8n and the YouTube, Instagram and TikTok upload APIs.
