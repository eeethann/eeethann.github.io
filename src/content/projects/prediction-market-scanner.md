---
title: "A prediction-market scanner on a Raspberry Pi"
summary: "A read-only collector that watched 15-minute markets on Kalshi and Polymarket once a second and tested, on paper, whether any trading idea survived fees and delay. None did."
role: "Personal project, built partly by hand and partly with Claude and my own self-hosted AI agent"
result: "No strategy passed its test, and no real money was traded"
period: "Started August 2026; data runs October to November 2026"
stack: ["Python", "SQLite", "asyncio", "WebSockets", "systemd", "Raspberry Pi 5"]
order: 50
---

## The problem

I wanted an algorithm and a forecaster to use in trading, and possibly to automate every part of the trading process for crypto, stocks or options. The scanner was the research for that: it collects the data and tests ideas on paper.

## What I built

The code is public: [github.com/eeethann/prediction-market-scanner](https://github.com/eeethann/prediction-market-scanner).

**A read-only collector.** The scanner watches Kalshi's 15-minute "price up or down" markets for Bitcoin, Ethereum, Solana and XRP, with more assets added in later versions. For the same moment it records the matching Polymarket market, which acts as a faster "leader" price, and the Coinbase spot price as a reference. It records how every 15-minute window settled. It never places a trade.

**How often it runs.** Continuously, as a systemd service on a Raspberry Pi 5. Order books and trades stream in over websockets, and one snapshot is taken every second. Each window is looked up 60 seconds before it starts, so data begins within a second of the boundary.

**Built for a small machine.** All database writes go through a single writer thread, so a slow SD card never blocks the collector. In its last run it wrote 66,415,126 rows in 521,961 commits. It measures the delay of every feed: the median was 4 ms for Kalshi, 11 ms for Coinbase and 50 ms for Polymarket.

**A report.** A separate script summarises the database for each asset: how much was collected and how fresh the quotes were, then each trading idea simulated honestly. That means following the leader with a one-second delay, resting an order instead of taking the price, hedging across the two venues, and counting how often the two venues settled the same window differently.

**Rules fixed before the data.** For later runs the decision rules were written down before the run started: each idea is read once, at a set point, and it either reaches a t-statistic of 2 or it is closed. No extensions and no retuning.

## My role

This is my own project. I built it partly by hand and partly with Claude and my own self-hosted AI agent.

## Result

No strategy passed, and no real money was traded. What the scanner found:

- **The first result was an illusion.** A 2.5-hour first version showed a 21% return on a cross-venue hedge. It was an artifact of polling every 3 seconds.
- **The hedge does not work.** Price gaps above 2 cents after fees are rare, and the two venues settle on different price feeds. They disagreed on 3 of the first 198 windows, which wipes out a hedge.
- **Following the faster market does not work.** It looked like +19% on paper. But Kalshi reprices within a median of 0.9 seconds, and one second after the signal the price has slipped 7 to 8 cents, more than the edge.
- **A longer run confirmed it.** Over five days, 134 hours and 4,356 settled windows on nine assets, nothing reached a t-statistic of 2 out of sample.

The collector last ran on 16 November 2026.
