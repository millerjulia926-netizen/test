import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from './password';

describe('password hashing', () => {
  it('hashes and verifies passwords', () => {
    const hash = hashPassword('correct-horse-battery');
    expect(hash.startsWith('scrypt:')).toBe(true);
    expect(verifyPassword('correct-horse-battery', hash)).toBe(true);
    expect(verifyPassword('wrong-password', hash)).toBe(false);
  });

  it('rejects malformed stored hashes', () => {
    expect(verifyPassword('password', 'not-a-valid-hash')).toBe(false);
  });
});
