# AI Company Content Router Usage

## Purpose

Use this skill to process Yuanbao summaries, WeChat-derived content, tool announcements, workflow ideas, and external AI information through the lens of a one-person AI company.

It is not a generic summarizer. It is a routing layer.

## Main Outcomes

Every item should end up in one of four outcomes:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

## Recommended Trigger

Use a short trigger like:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结：
[content]
```

You can also be more explicit:

```text
用 ai-company-content-router 处理下面这条内容：
[content]
```

## What The Skill Optimizes For

- monetization leverage
- reusable capability
- workflow potential
- environment fit
- explicit rejection of noise

## What It Should Not Do

- turn every input into knowledge
- overvalue big-brand AI references
- recommend OpenWork too early
- confuse inspiration with implementable systems

## Obsidian Placement

The most important destination rules are:

- `30_projects/00_candidate_pool/` for promising but unvalidated items
- `10_distilled` for validated reusable knowledge
- `20_crystals` only for rare long-term principles
- `30_projects` for project-level rules and designs
- `40_outputs` for content assets

## Candidate Pool Rule

If the output says `candidate_pool`, the item should usually become a note under:

```text
H:\Knowledge\MainVault\MainVault\30_projects\00_candidate_pool
```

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

- “is this interesting?”

It is:

- “does this improve revenue, leverage, reusable capability, or durable advantage?”
