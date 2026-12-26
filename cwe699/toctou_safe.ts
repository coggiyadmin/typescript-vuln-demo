import { openSync, writeSync, closeSync } from 'fs';
import { basename } from 'path';
export function write(name: string, data: string) {
  const p = '/var/app/data/' + basename(name);
  const fd = openSync(p, 'wx');
  writeSync(fd, data);
  closeSync(fd);
}
