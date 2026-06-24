#!/usr/bin/env bash
input=$(cat)
cmd=$(echo "$input" | node -e "let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{try{console.log(JSON.parse(d).command||'')}catch{}})")

block_patterns='rm -rf|git push --force|drop database|DROP TABLE'

if echo "$cmd" | grep -qiE "$block_patterns"; then
  echo '{"permission":"deny","userMessage":"Lệnh này bị chặn vì an toàn. Hỏi maintainer nếu cần."}'
  exit 0
fi

echo '{"permission":"allow"}'
