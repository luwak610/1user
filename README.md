# Knowledge System Repo

This repository is the engineering layer of the knowledge system.

It should contain:

- scripts
- workflow definitions
- templates and contracts
- environment examples
- operating docs
- Codex skills mirrored into the repo

It should not be used as the main storage location for:

- Obsidian knowledge assets
- raw captures
- exports
- provider secrets

## Storage Boundaries

- Repo: `H:\demo-project`
- Vault: `H:\Knowledge\MainVault\MainVault`
- Raw sources: `H:\Knowledge\raw_sources`
- Exports: `H:\Knowledge\exports`

In WSL the corresponding paths are:

- Repo: `/mnt/h/demo-project`
- Vault: `/mnt/h/Knowledge/MainVault/MainVault`
- Raw sources: `/mnt/h/Knowledge/raw_sources`
- Exports: `/mnt/h/Knowledge/exports`

## Recommended Working Split

- Codex: design, debug, implement, refactor, and high-value routing judgment
- OpenWork: long-running repeatable workflows after they are stable
- Obsidian: review, connect, curate, and store high-value outputs
- Human: value judgment, final selection, publication, and authorization

## Repo Layout

```text
docs/
config/
scripts/
skills/
```

## Useful Commands

Run the system health check from WSL:

```bash
npm run doctor
```

Use the verbose mode when you want explicit fixes for every line:

```bash
npm run doctor:verbose
```

Sync repo-side skills into the Codex skill home:

```bash
npm run skill:sync
```

## Skills

This repo mirrors custom Codex skills in version control.

Current custom skill:

- `skills/ai-company-content-router`

That skill is designed to route Yuanbao or WeChat-derived content into one of four outcomes:

- `admit_to_system`
- `candidate_pool`
- `record_as_lead`
- `discard`

It also forces a monetization mapping and environment-fit judgment for a one-person AI company.

See:

- `docs/ai-company-content-router-skill-design.md`
- `docs/ai-company-content-router-usage.md`

## Git Rules

- Keep `main` stable.
- Use short-lived branches for changes.
- Do not commit `.env`.
- Do not commit raw source material.
- Do not commit generated exports unless they are intentionally versioned examples.
- Keep repo-side skill source under `skills/` so it is reviewable and portable.

See `docs/repo_vault_boundary.md` and `docs/git_workflow.md`.
