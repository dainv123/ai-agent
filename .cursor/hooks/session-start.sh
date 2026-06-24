#!/usr/bin/env bash
state_file=".cursor/vibe-state.json"
if [ -f "$state_file" ]; then
  mode=$(node -e "console.log(JSON.parse(require('fs').readFileSync('$state_file')).mode||'bootstrap')")
  phase=$(node -e "console.log(JSON.parse(require('fs').readFileSync('$state_file')).phase||'intake')")
  echo "{\"additional_context\":\"Vibe session: mode=$mode phase=$phase. Đọc vibe-orchestrator skill và tuân thủ gate.\"}"
else
  echo '{}'
fi
