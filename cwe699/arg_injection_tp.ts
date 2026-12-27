import { execSync } from 'child_process';
export function find(name: string) { execSync('find /var/app ' + name); } // CWE-88
