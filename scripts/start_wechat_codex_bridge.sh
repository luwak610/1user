#!/usr/bin/env bash
set -euo pipefail

cd /mnt/h/demo-project

exec npx -y wechat-acp \
  --agent codex \
  --cwd /mnt/h/demo-project \
  --login \
  -v
