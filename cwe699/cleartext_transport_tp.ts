export async function login(password: string) {
  await fetch('http://auth.internal/login?password=' + password); // CWE-523
}
