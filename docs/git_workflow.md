# Git Workflow

## Why Git Matters Here

Your system will evolve through prompt changes, schema changes, path changes, and automation changes. Those changes need rollback and comparison.

Git is mandatory for:

- scripts
- templates
- workflow definitions
- operating rules
- sample fixtures

## Minimal Workflow

1. create or switch to a branch
2. make one coherent change
3. test the specific flow
4. commit with a focused message
5. merge only after the flow works

## Branch Naming

Use short names, for example:

- `feat/inbox-pipeline`
- `fix/path-config`
- `docs/repo-boundary`

## Commit Scope

Each commit should contain one logical change. Avoid mixing:

- template changes
- path changes
- provider changes
- workflow changes

in the same commit unless they are inseparable.

## Do Not Version

- `.env`
- secrets
- bulk raw source material
- generated exports
- local app settings that are machine-specific

