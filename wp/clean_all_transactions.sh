#!/usr/bin/env bash
# ==============================================================================
# CVMatch - Script to delete all database containers except skills and skus
# ==============================================================================

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_DIR="$ROOT_DIR/cv_match_api"

cd "$API_DIR" || exit 1

if [ -f ".venv/bin/python" ]; then
    PYTHON_BIN=".venv/bin/python"
elif [ -f "env/bin/python" ]; then
    PYTHON_BIN="env/bin/python"
elif command -v python3 >/dev/null 2>&1; then
    PYTHON_BIN="python3"
else
    echo "Error: Python 3 not found." >&2
    exit 1
fi

"$PYTHON_BIN" scripts/delete_transaction_data.py "$@"
