#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js is not installed. Install Node.js from https://nodejs.org or via 'brew install node'."
  exit 1
fi

if [ -n "$1" ]; then
  node server.js --dir "$1"
else
  node server.js
fi
