#!/usr/bin/env bash
set -euo pipefail

SKILL_NAME="ai-company-content-router"
REPO_SKILL_DIR="/mnt/h/demo-project/skills/${SKILL_NAME}"
TARGET_ROOT="${CODEX_HOME:-$HOME/.codex}/skills"
TARGET_DIR="${TARGET_ROOT}/${SKILL_NAME}"

mkdir -p "${TARGET_ROOT}"
rm -rf "${TARGET_DIR}"
cp -r "${REPO_SKILL_DIR}" "${TARGET_ROOT}/"

echo "Synced ${SKILL_NAME} to ${TARGET_DIR}"
