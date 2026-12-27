import { existsSync, writeFileSync } from 'fs';
export function write(name: string, data: string) {
  const p = '/var/app/data/' + name;
  if (existsSync(p)) writeFileSync(p, data); // CWE-367
}
