import { createHash } from 'crypto';
import { readFileSync, execFileSync } from 'fs';
import { execFileSync as run } from 'child_process';
export function update() {
  const body = readFileSync('/var/app/install.sh');
  if (createHash('sha256').update(body).digest('hex') !== 'abc') return;
  run('/usr/local/bin/install.sh');
}
