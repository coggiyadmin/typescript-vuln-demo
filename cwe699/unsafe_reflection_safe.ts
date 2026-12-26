const allowed: Record<string, unknown> = { ping: () => 'ok' };
export function make(name: string) {
  const fn = allowed[name];
  if (!fn) throw new Error('no');
  return fn;
}
