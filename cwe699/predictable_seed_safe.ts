import { randomBytes } from 'crypto';
export function sessionId() { return randomBytes(8).toString('hex'); }
