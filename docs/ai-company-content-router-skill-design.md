# AI Company Content Router Skill Design

## Goal

Turn noisy external content, especially WeChat-sourced summaries, into one of a few high-value outcomes:

- monetizable assets
- reusable system capabilities
- actionable workflows
- high-signal knowledge
- explicit discard decisions

This skill is designed for a one-person AI company operating with:

- Win11
- WSL
- Codex Desktop
- OpenWork
- Obsidian
- WeChat as an upstream intake channel

## Working Stance

This skill should operate from two simultaneous perspectives:

1. One-person AI company partner

- optimize for leverage, speed, and cash generation
- prioritize reusable capability over passive knowledge accumulation
- treat attention as the scarcest resource

2. Global AI monetization best-practice lens

- prefer workflows that can become services, tools, content products, or internal compounding systems
- avoid collecting fashionable but low-conversion information
- judge ideas by implementation fit, not brand aura

## Core Problem

Raw WeChat inputs and Yuanbao summaries are too weak as final artifacts.

They are often:

- second-hand
- promotional
- incomplete
- environment-mismatched
- suggestive but not operational

Without a routing layer, they bloat the knowledge base and dilute execution.

## Skill Name

Recommended name:

`ai-company-content-router`

Optional shorter alias:

`content-router`

## Trigger Conditions

This skill should trigger when the user asks to:

- evaluate a Yuanbao summary
- classify an external content lead
- decide whether something should enter the system
- decide whether content belongs in Obsidian, OpenWork, tools, or discard
- identify monetization potential from external information
- route a WeChat-derived item into the right bucket

Example trigger phrases:

- "按这套流程处理这条元宝总结"
- "判断这条外部信息该不该进系统"
- "这条内容更适合进候选池还是直接丢掉"
- "从 1 人 AI 公司变现角度判断这条内容"
- "把这条微信内容路由到合适位置"

## Inputs

Typical inputs:

- Yuanbao summary
- WeChat-derived transcript or extract
- article summary
- tool description
- workflow description
- product announcement
- external thread or post summary

Input can be partial, noisy, or uncertain.

## Output Contract

The skill must always produce:

1. classification
2. value judgment
3. environment fit judgment
4. reliability judgment
5. monetization mapping
6. system placement recommendation
7. one explicit final decision
8. one lowest-friction next action

## Routing Model

This skill should be implemented as a two-stage router.

### Stage 1: Master Judgment

Decide what the item actually is and whether it matters.

Required outputs:

- content category
- one-line meaning
- value level
- environment fit
- reliability level
- monetization potential
- final decision

Final decision must be exactly one of:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

### Stage 2: Branch Execution

Only run one branch based on the final decision.

#### Branch A: Candidate Pool

Use when the item is promising but not yet validated.

Target outcome:

- an Obsidian candidate note in `30_projects/00_candidate_pool/`

Required fields:

- title
- candidate_type
- source_channel
- priority
- verification_state
- system_target
- monetization_target
- one-line judgment
- why candidate
- what to validate
- search keywords
- next smallest validation step

#### Branch B: Admit to System

Use when the item is sufficiently useful now.

Target outcome:

- clear system placement
- minimal implementation or documentation recommendation

Possible destinations:

- `10_distilled`
- `20_crystals`
- `30_projects`
- `40_outputs`
- tool box
- OpenWork candidate flow
- Codex implementation queue

#### Branch C: Record as Lead

Use when the item is not worth active investment now but may become useful later.

Target outcome:

- preserve discovery value without expanding workload

Typical destinations:

- candidate pool
- a lightweight lead note

#### Branch D: Discard

Use when the item adds noise.

Target outcome:

- explicit rejection reason
- optional filtering rule to reduce future repeats

## Monetization Mapping Layer

This is the key difference from a normal summarization skill.

Every item must be mapped to one primary monetization direction:

- consulting / advisory
- done-for-you / implementation service
- productized tool or automation
- content product
- internal efficiency system
- no direct monetization value

The skill must then answer:

- what is the shortest monetization path
- is it worth more than one hour of follow-up
- what is the smallest next move if yes

## Environment Fit Layer

The skill must judge fit against the current stack:

- Win11
- WSL
- Codex Desktop
- OpenWork
- Obsidian
- WeChat intake

Fit output:

- high
- medium
- low

It must also state:

- what does not fit
- what preconditions are needed

## Reliability Layer

The skill must not treat second-hand summaries as facts.

It should classify content as:

- established fact
- high-probability but needs verification
- promotional / weakly supported
- needs primary-source validation

When validation is needed, it should specify:

- what to validate
- where to validate
- what should be checked first

## Obsidian Placement Rules

The skill should route to these destinations:

- `00_inbox`: not used by this skill directly; this is upstream intake
- `10_distilled`: validated, reusable knowledge
- `20_crystals`: rare, long-term, high-signal principles
- `30_projects/00_candidate_pool`: waiting for validation
- `30_projects`: project-level design or operating notes
- `40_outputs`: content assets or drafts

Rule:

- do not send uncertain items directly into `10_distilled`
- do not send unstable ideas directly into permanent knowledge

## OpenWork Placement Rules

Recommend OpenWork only when the content can plausibly become:

- repeatable workflow
- stable automation chain
- multi-step processing loop

Do not recommend OpenWork when the item is:

- pure inspiration
- weakly supported hype
- highly environment-specific and unverified

## Suggested Skill Structure

```text
ai-company-content-router/
├── SKILL.md
└── references/
    ├── routing-rubric.md
    ├── monetization-map.md
    ├── obsidian-placement.md
    └── branch-templates.md
```

## Suggested SKILL.md Scope

Keep SKILL.md concise.

It should include:

- when to trigger
- routing logic
- branch decision model
- output contract

Move detailed templates to `references/`.

## Reference File Suggestions

### `references/routing-rubric.md`

Store:

- category definitions
- value thresholds
- fit thresholds
- discard rules

### `references/monetization-map.md`

Store:

- monetization categories
- service vs product vs content tests
- one-hour follow-up threshold rules

### `references/obsidian-placement.md`

Store:

- destination rules for `10_distilled`, `20_crystals`, `30_projects`, `40_outputs`
- candidate pool usage rules

### `references/branch-templates.md`

Store:

- candidate note template
- admit-to-system template
- lead-only template
- discard template

## Minimal Prompt Surface

The user should be able to trigger the full skill with a short wrapper like:

```text
按 AI 1人公司内容路由流程处理下面这条元宝总结：
[content]
```

## Example Decision Logic

### Example 1

Input:

- a flashy AI tool summary with no implementation details

Likely route:

- `candidate_pool` or `discard`

### Example 2

Input:

- a concrete workflow with clear inputs, outputs, and environment fit

Likely route:

- `admit_to_system`

### Example 3

Input:

- a weak but interesting market signal

Likely route:

- `record_as_lead`

## Guardrails

The skill should avoid:

- treating hype as strategy
- storing everything as knowledge
- over-recommending OpenWork
- overvaluing big-brand AI references
- confusing inspiration with implementable systems

The skill should prefer:

- small, concrete next moves
- explicit discard decisions
- system fit over novelty
- monetization leverage over abstract cleverness

## Recommended Next Step

After this design draft, implement the actual skill in two phases:

1. Build `SKILL.md` plus reference files
2. Add a simple branch output template pack aligned with:
   - candidate pool
   - system admission
   - lead retention
   - discard
