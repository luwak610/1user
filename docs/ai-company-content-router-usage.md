# AI Company Content Router Usage

## Purpose

Use this skill to process Yuanbao summaries, WeChat-derived content, tool announcements, workflow ideas, and external AI information through the lens of a one-person AI company.

It is not a generic summarizer. It is a routing layer plus branch execution.

## Main Outcomes

Every item should end up in one of four outcomes:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

## Two Modes

### 1. Analysis Mode

Use when you want routing plus a ready-to-paste artifact, but do not want automatic file writes.

Example:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结：
[content]
```

Important:

- analysis mode should still continue into the selected branch
- it should not stop at route judgment only
- it should return a ready-to-paste candidate note, lead note, system note, or discard rationale

### 2. Write Mode

If you include `ob=` anywhere in the request, the skill should treat that as permission to write the routed result into Obsidian.

Example:

```text
ob= 按 AI 1人公司内容路由流程处理下面这条元宝总结，并直接落到合适的 Obsidian 位置：
[content]
```

Important:

- `ob=` is the write permission flag
- without `ob=`, the skill should not write files
- with `ob=`, the skill should write the selected branch artifact into Obsidian when appropriate and report the exact file path

## Expected Behavior

After routing, the skill should continue executing the selected branch.

That means:

- `candidate_pool` -> produce or write a full candidate note
- `admit_to_system` -> produce or write the destination artifact
- `record_as_lead` -> produce or write a lightweight parked lead note
- `discard` -> produce a discard rationale, and only write if explicitly asked to archive discards

It should not stop at analysis unless you explicitly ask for analysis only.

## What The Skill Optimizes For

- monetization leverage
- reusable capability
- workflow potential
- environment fit
- explicit rejection of noise
- downstream execution, not just commentary

## What It Should Not Do

- turn every input into knowledge
- overvalue big-brand AI references
- recommend OpenWork too early
- confuse inspiration with implementable systems
- stop after analysis when a branch outcome is already clear

## Obsidian Placement

The most important destination rules are:

- `30_projects/00_candidate_pool/` for promising but unvalidated items and parked leads
- `10_distilled` for validated reusable knowledge
- `20_crystals` only for rare long-term principles
- `30_projects` for project-level rules and designs
- `40_outputs` for content assets

If the natural destination is still operational or uncertain, the skill should prefer:

- `30_projects/00_candidate_pool/`
- or `30_projects/`

instead of forcing the item into durable knowledge too early.

## Candidate Pool Rule

If the output says `candidate_pool`, the item should usually become a note under:

```text
H:\Knowledge\MainVault\MainVault\30_projects\00_candidate_pool
```

If `ob=` is present, the skill should create the note there directly.

## OpenWork Rule

Recommend OpenWork only when the content can become:

- repeatable workflow
- stable automation chain
- multi-step processing loop

## Syncing The Skill

The repo stores the skill source under:

```text
skills/ai-company-content-router
```

To sync it into the active Codex skill home:

```bash
npm run skill:sync
```

Equivalent command:

```bash
bash scripts/sync_skill_to_codex_home.sh
```

## Current Working Stance

This skill should always operate from:

1. one-person AI company partner perspective
2. global AI monetization best-practice perspective

That means the default question is not:

- "is this interesting?"

It is:

- "does this improve revenue, leverage, reusable capability, durable advantage, or execution speed?"

## Recommended Trigger Forms

For routing plus branch execution:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结，并继续执行对应分支：
[content]
```

For routing plus direct Obsidian write:

```text
ob= 按 AI 1人公司内容路由流程处理下面这条元宝总结，并继续执行对应分支，直接写入合适的 Obsidian 位置：
[content]
```
