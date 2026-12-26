export async function login(password: string) {
  await fetch('https://auth.internal/login?password=' + password);
}
