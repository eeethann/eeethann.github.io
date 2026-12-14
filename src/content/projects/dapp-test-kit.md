---
title: "A test kit for crypto app front ends"
summary: "A public Playwright project that tests a sample dapp against a mock wallet, a local chain and the real MetaMask extension, including the cases where a person rejects, speeds up or cancels a transaction."
role: "Personal project, built with an AI coding assistant"
result: "31 fast tests passed 310 times out of 310 over 10 repeated runs, and a 3-test suite passes against the real MetaMask extension"
period: "December 2026"
stack: ["Playwright", "TypeScript", "JavaScript", "Solidity", "Foundry", "viem", "dAppwright", "GitHub Actions", "Allure"]
order: 25
---

## The problem

Job listings for QA roles at crypto companies ask for something my other projects do not show: testing an app whose key step happens in a wallet outside the page. The wallet is a browser extension with its own popups, and the person can reject, speed up or cancel anything they are asked to sign. I wanted a public project that tests those flows properly.

## What I built

The code is public: [github.com/eeethann/dapp-test-kit](https://github.com/eeethann/dapp-test-kit). The [latest test report](https://eeethann.github.io/dapp-test-kit/) is published from each run.

**A sample dapp.** A small page where a person connects a wallet, approves a vault, and deposits and withdraws a test token. Two small Solidity contracts sit behind it.

**A mock wallet.** The page gets a stand-in for the wallet that passes each request to the test, which signs with a local test account. The dapp's real wallet code runs; only the extension and its popups are replaced. A test decides in advance what the person would do.

**Several wallets in one browser.** Current wallets announce themselves to the page (EIP-6963), so a dapp can list them all. The sample dapp does this, and a test can put two mock wallets with different accounts in one page. That covers the wallet list, and checks that a wallet the person did not choose is never asked for anything.

**A private chain per worker.** Each Playwright worker starts its own local chain and deploys the contracts. The chain is put back to its starting state before every test, so tests run in parallel and in any order.

**Control of blocks and time.** A test can stop new blocks, produce one, and move the page's clock forward. Slow and stuck transactions are tested in milliseconds, without sleeping.

**A small suite against the real MetaMask.** Three tests install the real extension and click through its own screens: connect, approve and deposit, and reject a transaction. It is kept small on purpose, because every test through the extension is slower and depends on screens I do not control.

**The same structure I use at work.** Page objects, fixtures, `getByTestId()` selectors and criticality tags from C0 to C2. The suite is in TypeScript, and a few of the same tests are also written in JavaScript to show the two side by side.

**Continuous integration.** GitHub Actions runs the type check and the fast suite on every push and publishes an Allure report. The MetaMask suite runs in its own workflow on every push and once a week. The workflows store no secrets and pin every action to an exact commit.

## What the tests cover

- **Connecting:** connects and shows balances, the person rejects, connects after a rejection, access removed in the wallet.
- **Several wallets:** a wallet that only announces itself, choosing between two, transactions going only to the chosen one, a wallet that appears late, a wallet that announces twice, changing wallet.
- **Networks:** wallet on another network, switching, rejecting the switch, the network changing while connected.
- **Transactions:** approve then deposit, withdraw, the person rejects.
- **Failures:** deposit without approval, amount above the balance, withdrawal above the deposit, zero amount, a transaction that reverts on chain.
- **Waiting and replaced transactions:** waiting until a block arrives, buttons locked meanwhile, never confirmed, sped up in the wallet, cancelled in the wallet.

Tests that move money check the result twice: what the page shows, and what the chain holds, read directly.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code.

## Result

- The fast suite has 31 tests: 28 in TypeScript and 3 in JavaScript. It runs in under ten seconds.
- Run 10 times in a row, it passed 310 times out of 310. Earlier, at 24 tests, it passed 480 times out of 480 over 20 runs.
- An earlier 10-repeat run failed 7 times out of 180 and exposed a real flaw: the chain was only reset for tests that used the wallet. That was fixed, and repeat runs are now part of how I check a suite.
- Breaking the dapp's handling of a cancelled transaction on purpose made the matching test fail, which shows the test checks what it claims to. The same was done for the wallet-change test: with the dapp still listening to the first wallet, it failed.
- The MetaMask suite passed against MetaMask 13.56.0 and against 13.61.0, the newest release on 14 December 2026.
