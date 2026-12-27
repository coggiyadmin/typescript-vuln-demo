import { writeFileSync } from 'fs';
import { basename } from 'path';
export function upload(name: string, bytes: Buffer) {
  if (bytes.length > 1_000_000 || !name.endsWith('.png')) throw new Error('no');
  writeFileSync('/var/app/uploads/' + basename(name), bytes);
}
