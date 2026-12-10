---
title: "A prediction-market scanner on a Raspberry Pi"
summary: "A Python program that scans the Polymarket and Kalshi prediction markets from a Raspberry Pi 5, logs to SQLite and writes a report."
role: "Personal project"
period: "TODO: when you built it"
stack: ["Python", "SQLite", "systemd", "Raspberry Pi 5", "Tailscale"]
order: 50
---

## The problem

<mark>TODO: say what you wanted the scanner to find, and why.</mark>

## What I built

**The scanner.** A Python program that scans two prediction markets, Polymarket and Kalshi. <mark>TODO: say what it looks for in each market and how often it runs.</mark>

**Logging.** What it finds is logged to a SQLite database.

**A report.** A separate script turns the log into a report. <mark>TODO: say what the report shows.</mark>

**Running unattended.** The scanner runs as a systemd service on a Raspberry Pi 5. I set the Pi up headless, with SSH keys for access, VS Code Remote-SSH for development and Tailscale for reaching it remotely.

## My role

This is my own project. <mark>TODO: confirm this was built with Claude Code, as the other personal projects were.</mark>

## Result

<mark>TODO: no result was supplied. Say what the scanner found, including if the answer was "nothing worth acting on", or delete this section.</mark>
