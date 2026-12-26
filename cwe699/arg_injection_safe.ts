import { execFileSync } from 'child_process';
export function find(name: string) {
  if (name.includes('-') || name.includes(' ')) throw new Error('no');
  execFileSync('find', ['/var/app', name]);
}
