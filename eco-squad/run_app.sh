#!/bin/bash
# Run from the script's own directory so it works regardless of the caller's CWD
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# The static app is served with http-server (see package.json "start" script)
npm start