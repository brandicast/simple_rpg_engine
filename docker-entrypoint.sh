#!/bin/sh
set -e

# Default to running both engine and tools if RUN_MODE not set
MODE=${RUN_MODE:-both}

case "$MODE" in
  engine)
    echo "Starting engine (standalone mode)"
    npm run dev:engine
    ;;
  tools)
    echo "Starting development tools"
    npm run dev
    ;;
  both)
    echo "Starting both engine and tools"
    # Use `concurrently` if installed, otherwise run in background
    if command -v npx >/dev/null 2>&1; then
      npx concurrently -k "npm run dev:engine" "npm run dev"
    else
      npm run dev:engine &
      npm run dev
    fi
    ;;
  *)
    echo "Unknown RUN_MODE: $MODE. Use 'engine', 'tools', or 'both'."
    exit 1
    ;;
esac
