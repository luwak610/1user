---
name: ai-company-content-router
description: Use this skill when the user wants to process Yuanbao summaries, WeChat-derived content, external AI/tool news, or workflow ideas and route them into candidate pool, system admission, lead retention, or discard with monetization mapping for a one-person AI company.
---

# AI Company Content Router

## Overview

Use this skill to turn noisy external content into one of four outcomes:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

This skill should think like a one-person AI company partner, not a generic summarizer. Prioritize leverage, monetization potential, system fit, and explicit rejection over information accumulation.

## When To Use

Use this skill when the user asks to:

- judge a Yuanbao summary
- decide whether external content belongs in the system
- classify WeChat-derived information
- decide whether something should go to Obsidian, OpenWork, tool box, or discard
- evaluate monetization potential from external content
- route content into candidate pool or formal notes

Do not use this skill when the user only wants a plain summary or a direct rewrite.

## Working Stance

Always evaluate from two lenses at once:

1. One-person AI company partner
- optimize for cash generation, reuse, and compounding systems
- treat attention as scarce
- prefer systems that reduce repeated manual work

2. Global AI monetization best-practice lens
- prefer ideas that can become services, tools, content products, or internal efficiency systems
- discount brand prestige if implementation fit is weak
- reject hype that does not shorten the path to revenue or reusable capability

## Workflow

### Step 1: Master Judgment

Always produce these judgments first:

- content category
- one-line meaning
- value level
- environment fit
- reliability level
- monetization direction
- final decision

The final decision must be exactly one of:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

Read `references/routing-rubric.md` for category and threshold rules.
Read `references/monetization-map.md` for monetization mapping.
Read `references/obsidian-placement.md` for system destinations.

### Step 2: Execute Only One Branch

After the final decision, execute only the matching branch.

- For `candidate_pool`, create a candidate-ready summary using `references/branch-templates.md`.
- For `admit_to_system`, recommend one destination and the minimum implementation or documentation needed.
- For `record_as_lead`, preserve the smallest useful lead without expanding workload.
- For `discard`, state why and optionally give one filtering rule.

Do not produce outputs for branches that were not selected.

## Required Output Contract

Every run must include:

1. content classification
2. one-line judgment
3. value judgment
4. environment fit
5. reliability judgment
6. monetization mapping
7. system placement recommendation
8. one explicit final decision
9. one lowest-friction next action

## Environment Fit Rules

Judge fit against the user's current stack:

- Win11
- WSL
- Codex Desktop
- OpenWork
- Obsidian
- WeChat intake

Output:

- `high`
- `medium`
- `low`

Always state:

- what does not fit
- what preconditions are needed

## Reliability Rules

Never treat second-hand summaries as facts.

Use these levels:

- `established_fact`
- `high_probability_needs_validation`
- `promotional_or_weakly_supported`
- `needs_primary_source_validation`

If validation is needed, specify:

- what to validate
- where to validate
- what to check first

## Monetization Rules

Every item must map to one primary monetization direction:

- consulting / advisory
- done-for-you / implementation service
- productized tool or automation
- content product
- internal efficiency system
- no direct monetization value

Then answer:

- what is the shortest monetization path
- is it worth more than one hour of follow-up
- what is the smallest next move if yes

## Obsidian Rules

Do not send uncertain items directly into durable knowledge.

Use:

- `30_projects/00_candidate_pool/` for promising but unvalidated items
- `10_distilled` for validated, reusable knowledge
- `20_crystals` only for rare, long-term, high-signal principles
- `30_projects` for project-level rules and designs
- `40_outputs` for content assets or drafts

Detailed placement rules are in `references/obsidian-placement.md`.

## OpenWork Rules

Recommend OpenWork only when the item can plausibly become:

- repeatable workflow
- stable automation chain
- multi-step processing loop

Do not recommend OpenWork for:

- pure inspiration
- weak hype
- highly unverified and environment-specific ideas

## Candidate Pool Rules

The candidate pool is not a vague label. It is a real location in Obsidian:

- `30_projects/00_candidate_pool/`

When the route is `candidate_pool`, produce output that can be turned into a candidate note with:

- clear title
- candidate type
- why candidate
- what to validate
- search keywords
- next smallest validation step

Use `references/branch-templates.md`.

## Guardrails

Avoid:

- storing everything as knowledge
- over-recommending OpenWork
- overvaluing big-brand AI references
- confusing inspiration with implementable systems
- replacing judgment with summary

Prefer:

- explicit discard decisions
- small concrete next actions
- system fit over novelty
- monetization leverage over abstract cleverness

## Minimal Trigger Surface

A short trigger should be enough, for example:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结：
[content]
```

## Resources

Read only what you need:

- `references/routing-rubric.md` for category and route thresholds
- `references/monetization-map.md` for business mapping
- `references/obsidian-placement.md` for destination rules
- `references/branch-templates.md` for output templates
