---
title: "A home lab that watches and backs up itself"
summary: "Four machines running about a dozen services, with nightly backups, a watchdog and a security monitor that alert my phone."
role: "Personal project. I designed and run it, building with an AI coding assistant"
period: "Ongoing"
stack: ["Linux", "systemd", "Python", "SQLite", "rsync", "SSH", "Tailscale", "Playwright"]
order: 30
---

## The problem

<mark>TODO: say in a sentence or two why you built the lab and what you wanted from it.</mark>

## What I built

**The lab.** A Raspberry Pi 5, an Ubuntu workstation, a Windows PC and a Raspberry Pi 4, linked by key-based SSH. About a dozen always-on and scheduled services run under systemd.

**Backups.** Every night an incremental rsync snapshot is taken from the Pi to the workstation. Databases are checked for integrity when they arrive, daily and weekly copies are retained, and the code history is also kept off the device in Git.

**A watchdog.** Every five minutes it checks every service and data feed, and sends a push alert to my phone on failure and again on recovery.

**A security monitor.** Every ten minutes it compares open ports, accounts, SSH logins and the hashes of critical files on both nodes against a baseline, and alerts me when something changes. I also audited the router's UPnP port mappings and the configuration of a Windows machine.

**Remote access without open ports.** A password-protected internal web application is served to my phone over a WireGuard-based mesh VPN (Tailscale), with no inbound ports opened on the router.

**Data services and dashboards.** Python services collect data from REST APIs into SQLite and serve live web dashboards. Playwright runs nightly visual regression checks against those dashboards.

**Home automation.** Home Assistant runs on the Raspberry Pi 4 for automation, energy monitoring and network security monitoring.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code.

## Result

<mark>TODO: no result was supplied. Add a concrete outcome if you have one, for example a failure the watchdog caught, or delete this section.</mark>
