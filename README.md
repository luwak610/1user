# Knowledge System Repo

This repository is the engineering layer of the knowledge system.

It should contain:

- scripts
- workflow definitions
- templates and contracts
- environment examples
- operating docs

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

- Codex: design, debug, implement, refactor
- OpenWork: long-running repeatable workflows
- Obsidian: review, connect, curate, publish-ready knowledge
- Human: value judgment, final selection, publication

## Repo Layout

Suggested layout for the next step:

```text
docs/
config/
scripts/
logs/
tmp/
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

## Git Rules

- Keep `main` stable.
- Use short-lived branches for changes.
- Do not commit `.env`.
- Do not commit raw source material.
- Do not commit generated exports unless they are intentionally versioned examples.

See `docs/repo_vault_boundary.md` and `docs/git_workflow.md`.
