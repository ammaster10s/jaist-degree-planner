#!/bin/bash
cd "$(dirname "$0")" || exit 1
URL="http://localhost:5175"

if lsof -i :5175 >/dev/null 2>&1; then
  echo "JAIST Degree Planner is already running at $URL"
  open "$URL"
  exit 0
fi

echo "Starting JAIST Degree Completion & Credit Ledger at $URL ..."
echo "Your boards auto-save to: $(pwd)/data/boards.json"
(sleep 1.5 && open "$URL") &
npm run dev
