---
name: ai-company-content-router
description: Use this skill when the user wants to process Yuanbao summaries, WeChat-derived content, external AI/tool news, or workflow ideas and route them into candidate pool, system admission, lead retention, or discard with monetization mapping, branch execution, and optional Obsidian write-through for a one-person AI company.
---

# AI Company Content Router

## Overview

Use this skill to turn noisy external content into one of four outcomes:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

This skill should think like a one-person AI company partner, not a generic summarizer. Prioritize leverage, monetization potential, system fit, explicit rejection, and downstream execution over information accumulation.

## When To Use

Use this skill when the user asks to:

- judge a Yuanbao summary
- decide whether external content belongs in the system
- classify WeChat-derived information
- decide whether something should go to Obsidian, OpenWork, tool box, or discard
- evaluate monetization potential from external content
- route content into candidate pool or formal notes
- archive or land routed content into Obsidian

Do not use this skill when the user only wants a plain summary or a direct rewrite.

## Execution Modes

This skill supports two modes.

### Analysis Mode

Use this when the user wants routing and branch output but has not explicitly asked to write files.

Behavior:

- perform the route judgment
- execute the matching branch
- return a ready-to-paste artifact
- do not write files automatically

### Write Mode

If the user includes `ob=` anywhere in the request, treat that as permission to write the routed result into Obsidian.

Behavior:

- perform the route judgment
- execute the matching branch
- write the result into the correct Obsidian destination when appropriate

Rule:

- if `ob=` is absent, do not stop at analysis; still execute the matching branch and return the artifact
- if `ob=` is present, write the artifact instead of only describing what should happen
- if the user explicitly asks for analysis only, routing only, or comparison only, you may skip branch artifact generation and file writes

## Working Stance

Always evaluate from two lenses at once.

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

- For `candidate_pool`, create a candidate-ready note using `references/branch-templates.md`.
- For `admit_to_system`, choose one destination, then produce the minimum note, plan, or implementation artifact needed for that destination.
- For `record_as_lead`, preserve the smallest useful lead without expanding workload.
- For `discard`, state why and optionally give one filtering rule.

Do not produce outputs for branches that were not selected.

### Step 3: Default Follow-Through

Do not stop after the route decision.

Default behavior:

- `candidate_pool` -> produce a complete candidate note body
- `admit_to_system` -> produce the concrete destination artifact
- `record_as_lead` -> produce a minimal lead note or lead record
- `discard` -> produce a discard rationale and a filtering rule

If `ob=` is present, write the artifact into Obsidian when appropriate.
If `ob=` is absent, return the artifact in a ready-to-paste format.

### Step 4: Write The File When `ob=` Is Present

When write mode is active, do real file work instead of only proposing it.

Write rules:

- write exactly one primary note unless the user explicitly asks for multiple outputs
- prefer the minimum durable note that preserves the decision and next action
- after writing, report the exact file path and one-line reason for the placement
- if the natural destination is not a durable knowledge note yet, write a control note under `30_projects/` rather than forcing it into `10_distilled`
- do not write discard records unless the user explicitly asks to archive discards

Vault locations:

- Windows: `H:\Knowledge\MainVault\MainVault`
- WSL: `/mnt/h/Knowledge/MainVault/MainVault`

If a directory is missing, create it only when the request clearly requires write mode and the directory is an expected part of the system.

### Step 5: File Naming Rules

When you write a file in Obsidian:

- prefer a short lowercase English slug derived from the note title
- use hyphens, not spaces
- keep the filename stable and descriptive
- add a route-specific prefix only when needed for clarity

Fallback naming:

- `candidate-YYYYMMDD-HHMMSS.md`
- `lead-YYYYMMDD-HHMMSS.md`
- `project-YYYYMMDD-HHMMSS.md`
- `distilled-YYYYMMDD-HHMMSS.md`
- `output-YYYYMMDD-HHMMSS.md`

Do not block on perfect filenames. A usable stable name is better than asking the user.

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
10. the executed branch artifact unless the user explicitly asks for analysis only

If write mode is active and a file is written, also include:

11. exact write path
12. one-line statement of what was written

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

In write mode, write directly to those locations when the route justifies it.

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

In write mode:

- create a short lowercase English slug from the title when practical
- write the note under `30_projects/00_candidate_pool/`
- follow the candidate pool template shape
- populate frontmatter fields rather than leaving them blank when the information can be inferred from context

Use `references/branch-templates.md`.

## Lead Rules

When the route is `record_as_lead`:

- keep the artifact smaller than a candidate note
- preserve only the discovery value
- in write mode, place the lead note under `30_projects/00_candidate_pool/` unless the user names a different destination
- mark it as a lead-oriented candidate instead of a validated note
- include a clear revisit trigger so the lead does not become dead storage

## Discard Rules

When the route is `discard`:

- default to returning a discard rationale rather than writing a file
- only write a discard record if the user explicitly asks to archive discards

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
- branch execution over analysis-only stopping

## Minimal Trigger Surface

A short trigger should be enough, for example:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结：
[content]
```

Write-mode trigger example:

```text
ob= 按 AI 1人公司内容路由流程处理下面这条元宝总结，并直接把结果落到合适的 Obsidian 位置：
[content]
```

If the user wants automatic Obsidian persistence in another chat, they should include `ob=` in the request. Without `ob=`, the skill should still execute the chosen branch, but it should return a ready-to-paste artifact rather than writing files.

## Resources

Read only what you need:

- `references/routing-rubric.md` for category and route thresholds
- `references/monetization-map.md` for business mapping
- `references/obsidian-placement.md` for destination rules and write behavior
- `references/branch-templates.md` for branch output templates
