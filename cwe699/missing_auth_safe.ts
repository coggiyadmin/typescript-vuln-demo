export function purge(auth: string) {
  if (auth !== 'Bearer admin') throw new Error('unauth');
  return 'deleted';
}
