#!/usr/bin/env bash
# ==============================================================================
# CVMatch - Script to delete transaction data while preserving master data
# ==============================================================================

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_DIR="$ROOT_DIR/cv_match_api"

cd "$API_DIR" || exit 1

if [ -f ".venv/bin/python" ]; then
    PYTHON_BIN=".venv/bin/python"
elif [ -f "env/bin/python" ]; then
    PYTHON_BIN="env/bin/python"
else
    PYTHON_BIN="python3"
fi

"$PYTHON_BIN" scripts/delete_transaction_data.py "$@"

