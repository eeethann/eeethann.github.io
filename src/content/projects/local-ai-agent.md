---
title: "A self-hosted AI agent with a fact check and an evaluation suite"
summary: "A language model running on my own hardware that can act only through an allow-list of tools, with its output checked against a facts file and scored by 37 test cases."
role: "Personal project. I designed and run it, building with an AI coding assistant"
result: "An evaluation suite of 37 cases in four suites, with a pass-rate history"
period: "Ongoing"
stack: ["Ollama", "Python", "SQLite", "NVIDIA CUDA", "Embeddings"]
order: 40
---

## The problem

I wanted to use my own resources instead of relying on tokens from OpenAI or Anthropic.

## What I built

The fact check, the grading step and the evaluation runner are public as a separate project that uses made-up facts: [github.com/eeethann/llm-eval-suite](https://github.com/eeethann/llm-eval-suite).

**The model.** I installed NVIDIA drivers and self-hosted a large language model with Ollama, a 32-billion-parameter model at first, split across GPU and system memory.

**A restricted agent.** The model can act only through an allow-list of about 30 tools, and every action is logged. This is a defence against prompt injection. Its email ability is limited to one recipient.

**Retrieval over its documents.** Files are split into passages, embedded with a local embedding model and searched by meaning with a keyword boost. The agent answers from the passages it finds. A second index, SQLite full-text search with optional embeddings, covers audio transcripts and saved project files.

**A fact check.** Documents the model drafts are checked sentence by sentence against a facts file: names, numbers, lengths of experience, tools on a banned list and borrowed phrases. A draft that states anything unsupported is sent back to the model.

**An evaluation suite.** 37 cases in four suites cover the fact check, document retrieval, a judge scored on real inputs frozen with known answers, and question answering from retrieved passages. That last suite includes questions the documents do not answer, which the agent must refuse. Some cases change one thing in an input and require the grade to stay the same. Each run is added to a pass-rate history and written up as a report.

## My role

This is my own project. I built it with an AI coding assistant, Claude Code.

## Result

The agent's model steps are covered by 37 evaluation cases, and every run is added to a pass-rate history.