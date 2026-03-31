# Repo / Vault Boundary

## Purpose

Keep engineering assets and knowledge assets separate.

This prevents three common failures:

1. scripts and prompts drifting without version control
2. Vault being polluted by raw machine outputs
3. path and environment assumptions leaking across tools

## What Lives In The Repo

- automation scripts
- workflow definitions
- prompt templates
- data contracts
- provider adapters
- health-check scripts
- operating documents

## What Lives In The Vault

- inbox entries
- distilled notes
- crystals
- project notes
- output drafts
- review notes

## What Stays Outside Both

- bulky raw capture files
- temporary transcription artifacts
- exports for external delivery
- secrets

Recommended locations:

- raw sources: `H:\Knowledge\raw_sources`
- exports: `H:\Knowledge\exports`

## Synced Knowledge Rule

Externally synced knowledge should not be dropped into `00_inbox`, `10_distilled`, or `20_crystals`.

Use a dedicated Vault folder instead:

- `50_synced_kb`

This area is for reference libraries imported from elsewhere. It is not the same as captured source material and it is not automatically promoted to long-term crystal knowledge.

## Promotion Rule

If synced content becomes genuinely useful, extract or rewrite the useful part into:

- `10_distilled`
- `20_crystals`
- `30_projects`

Do not treat the synced directory itself as your final knowledge asset layer.

