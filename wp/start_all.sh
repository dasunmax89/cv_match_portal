#!/usr/bin/env bash
# ==============================================================================
# Script to launch API, Worker, and Angular UI concurrently in your terminal
# ==============================================================================

cleanup() {
  echo "Shutting down background services..."
  kill $(jobs -p) 2>/dev/null || true
  lsof -ti :8080 | xargs kill -9 2>/dev/null || true
}

trap cleanup EXIT INT TERM

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "=================================================="
echo "🚀 Starting CVMatch Stack (FastAPI + Angular Frontend)"
echo "=================================================="

# Ensure port 8080 is clear before starting
lsof -ti :8080 | xargs kill -9 2>/dev/null || true

echo "[1/2] Starting FastAPI Server (Port 8080)..."
cd "$ROOT_DIR/cv_match_api" || exit
source .venv/bin/activate 2>/dev/null || true
export PYTHONPATH=.
python run.py &

echo "[2/2] Starting Angular UI Frontend (Port 4204)..."
cd "$ROOT_DIR/cv_match_portal" || exit
npm start &

wait
