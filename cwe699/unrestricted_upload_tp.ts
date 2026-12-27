import { writeFileSync } from 'fs';
export function upload(name: string, bytes: Buffer) {
  writeFileSync('/var/app/uploads/' + name, bytes); // CWE-770
}
