# Obsidian Placement Rules

## Core Destinations

### `30_projects/00_candidate_pool/`

Use for:

- promising but unvalidated workflows
- candidate tools
- candidate monetization ideas
- candidate information leads
- parked leads that are worth preserving but not acting on now

### `10_distilled`

Use for:

- validated reusable knowledge
- high-signal working notes
- distilled findings that survived verification

### `20_crystals`

Use only for:

- rare long-term principles
- durable decision rules
- very high-signal insights

### `30_projects`

Use for:

- operating rules
- project designs
- workflow definitions
- system notes

### `40_outputs`

Use for:

- article drafts
- scripts
- content products
- publishable or near-publishable assets

## Write-Mode Rules

If the user includes `ob=`:

- `candidate_pool` -> write into `30_projects/00_candidate_pool/`
- `admit_to_system` -> write to exactly one chosen destination
- `record_as_lead` -> write a lightweight parked lead note into `30_projects/00_candidate_pool/` unless the user says otherwise
- `discard` -> do not write unless the user explicitly asks to archive discards

## Directory Defaults

Assume this vault root unless the user overrides it:

- Windows: `H:\Knowledge\MainVault\MainVault`
- WSL: `/mnt/h/Knowledge/MainVault/MainVault`

Preferred write targets:

- candidate pool -> `/mnt/h/Knowledge/MainVault/MainVault/30_projects/00_candidate_pool/`
- distilled note -> `/mnt/h/Knowledge/MainVault/MainVault/10_distilled/`
- crystal note -> `/mnt/h/Knowledge/MainVault/MainVault/20_crystals/`
- project note -> `/mnt/h/Knowledge/MainVault/MainVault/30_projects/`
- output draft -> `/mnt/h/Knowledge/MainVault/MainVault/40_outputs/`

If the user asks for Obsidian write-through and the best destination is still an execution-layer concept such as a Codex task or OpenWork candidate flow, write a control note into `30_projects/` rather than inventing a non-Obsidian target.

## Filename Conventions

Use a short lowercase English slug when practical.

Fallback conventions:

- candidate note -> `candidate-YYYYMMDD-HHMMSS.md`
- lead note -> `lead-YYYYMMDD-HHMMSS.md`
- project note -> `project-YYYYMMDD-HHMMSS.md`
- distilled note -> `distilled-YYYYMMDD-HHMMSS.md`
- output note -> `output-YYYYMMDD-HHMMSS.md`

The exact filename matters less than:

- being deterministic enough to find again
- avoiding spaces
- preserving the route intent

## Placement Guardrails

- uncertain items do not go directly to `10_distilled`
- hype does not go to `20_crystals`
- raw intake does not get treated as knowledge
- candidate ideas should stay in the candidate pool until validated
- write mode should not create more files than needed
- when in doubt, prefer a reversible note in `30_projects/00_candidate_pool/` or `30_projects/`
