---
title: "A home lab that watches and backs up itself"
summary: "Four machines running about a dozen services, with nightly backups, a watchdog and a security monitor that alert my phone."
role: "Personal project. I designed and run it, building with an AI coding assistant"
result: "The watchdog caught the Pi going offline and an overdue backup, and reported each recovery"
period: "Ongoing"
stack: ["Linux", "systemd", "Python", "SQLite", "rsync", "SSH", "Tailscale", "Playwright"]
order: 30
---

## The problem

I built it to automate things around my house, and to have a system I could reach remotely for experimenting with new technologies, AI agents and language models.

## What I built

A version of the watchdog and the security check, with my own settings taken out, is public: [github.com/eeethann/homelab-watchdog](https://github.com/eeethann/homelab-watchdog).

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

**The watchdog has caught real failures.** Late on 6 December 2026 it alerted that the Pi had stopped answering at all. By the next morning it had also flagged that the security report from the Pi was overdue and that the nightly backup was late, 26.2 hours since the last one against a limit of 26. The router had given the Pi a new address. After the fix, the watchdog reported each one recovered, ending with the next nightly backup.

**It also catches smaller things.** Its history includes a nightly visual check that found 10 of 12 dashboard pages changed.

**The security review found work to do.** I had an AI assistant assess the security of the setup. It found system and driver updates that were overdue and an open port on the Pi, and the watchdog and the security monitor came out of that review.
