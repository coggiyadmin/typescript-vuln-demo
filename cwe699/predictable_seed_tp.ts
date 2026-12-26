export function sessionId() {
  const seed = Date.now(); // CWE-335
  return seed ^ 0x5a5a;
}
