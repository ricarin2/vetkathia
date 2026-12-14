#!/bin/bash
# Instala playwright-cli en sesiones de Claude Code en la nube (los contenedores
# se crean de cero y las instalaciones globales no persisten).
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

PLAYWRIGHT_CLI_VERSION="0.1.26"

if ! command -v playwright-cli >/dev/null 2>&1; then
  npm install -g "@playwright/cli@${PLAYWRIGHT_CLI_VERSION}" >/dev/null 2>&1 \
    || echo "Aviso: no se pudo instalar @playwright/cli" >&2
fi
