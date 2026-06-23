#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DB_PATH="${ROOT_DIR}/server/courtline.db"
BACKUP_DIR="${ROOT_DIR}/backups"
TIMESTAMP="$(date +%Y-%m-%d)"
BACKUP_FILE="${BACKUP_DIR}/courtline-${TIMESTAMP}.db"

if [[ ! -f "${DB_PATH}" ]]; then
  echo "Database not found: ${DB_PATH}" >&2
  exit 1
fi

mkdir -p "${BACKUP_DIR}"

if command -v sqlite3 >/dev/null 2>&1; then
  sqlite3 "${DB_PATH}" ".backup '${BACKUP_FILE}'"
else
  cp "${DB_PATH}" "${BACKUP_FILE}"
fi

echo "Backup created: ${BACKUP_FILE}"
