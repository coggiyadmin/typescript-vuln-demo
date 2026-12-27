export function make(typeName: string) {
  return require(typeName); // CWE-470
}
