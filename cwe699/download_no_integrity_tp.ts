import { execSync } from 'child_process';
export async function update() {
  const code = await fetch('http://updates.internal/install.sh').then(r => r.text());
  execSync(code); // CWE-494
}
