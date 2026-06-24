import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

export function logEvent(cwd, event) {
  const dir = join(cwd, '.cursor');
  mkdirSync(dir, { recursive: true });
  const line = JSON.stringify({ at: new Date().toISOString(), ...event });
  appendFileSync(join(dir, 'vibe-events.jsonl'), `${line}\n`);
}
