#!/usr/bin/env bash
# ==============================================================================
# CVMatch - Delete All Transactions (Except Candidates, Users, Companies, Master Data)
# ==============================================================================
#
# This script deletes all transactional data while strictly preserving:
#   [PROTECTED / PRESERVED]
#   - Candidates: Candidate profiles, resumes, and background data ('candidates')
#   - Users: User login and authentication credentials ('users')
#   - Companies: Recruiter & company workspace profiles ('companies')
#   - Master Data: Lightcast skills taxonomy ('skills') & SKU plans ('skus')
#
#   [PURGED TRANSACTIONS]
#   - matches: Job applications, match evaluations, interview schedules, test results
#   - jobs: Job postings, criteria, SJT assessments
#   - initial_assessments: Candidate CV evaluation results from onboarding
#   - invites: Recruiter team invitation tokens
#   - sales: Subscriptions, purchases, invoices, Payrexx logs
#   - contracts: Employment contract offers, commissions, signed agreements
#
# Usage:
#   ./delete_transactions_except_users.sh --dry-run        # Preview what would be deleted
#   ./delete_transactions_except_users.sh                  # Interactive deletion (prompts for confirmation)
#   ./delete_transactions_except_users.sh -y               # Non-interactive deletion (bypasses prompt)
#   ./delete_transactions_except_users.sh --include-blobs  # Also delete uploaded job PDFs / CV blobs
# ==============================================================================

set -eo pipefail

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
    echo "Error: Python 3 not found. Please activate your environment." >&2
    exit 1
fi

echo "======================================================================"
echo "  CVMatch - Delete All Transactions"
echo "  PRESERVING: Candidates, Users, Companies, and Master Data (skills, skus)"
echo "======================================================================"

exec "$PYTHON_BIN" scripts/delete_transaction_data.py --preserve-users "$@"

