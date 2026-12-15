---
title: "SQL patterns with tests"
summary: "Four T-SQL patterns I rely on for test data and data fixes, each one tested against a real SQL Server in the pipeline."
role: "Personal project, built with an AI coding assistant"
result: "17 tests pass against SQL Server 2022 in GitHub Actions"
period: "December 2026"
stack: ["T-SQL", "SQL Server", "Python", "pytest", "GitHub Actions"]
order: 28
---

## The problem

SQL scripts for test data and data fixes are often run by hand and never tested. A script that is safe the first time can do damage the second time, or change more rows than anyone meant. I wanted a small public set of patterns that avoid those problems, with tests that prove it.

## What I built

The code is public: [github.com/eeethann/sql-patterns](https://github.com/eeethann/sql-patterns).

**A seed script that is safe to run twice.** It updates rows that exist and inserts the ones that do not, and reports how many of each.

**Removing duplicates.** A preview script shows what would be removed. The real script keeps one customer from each set of duplicates and moves their orders and referrals to the one that is kept.

**The `NOT IN` trap.** A query using `NOT IN` returns nothing when the list contains a null. The repo holds the wrong version and the right one side by side.

**A guarded update.** The script states how many rows it expects to change. If the count is different, it rolls back and raises an error.

**Tests against a real database.** The pipeline starts SQL Server 2022 in a container, and 17 pytest tests run each script against a scratch database and check the rows afterwards.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code. The schema and data are made up for the project.

## Result

- All 17 tests passed on the first run in GitHub Actions.
- The tests run only in the pipeline, because none of my own machines has SQL Server.
