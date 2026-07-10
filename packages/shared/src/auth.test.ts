import { describe, expect, it } from 'vitest';
import {
  MAX_LOGIN_ATTEMPTS,
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  validatePasswordLength,
} from './auth';

describe('auth scaffolding', () => {
  it('enforces the minimum password length', () => {
    expect(validatePasswordLength('short')).toEqual({
      valid: false,
      minLength: MIN_PASSWORD_LENGTH,
    });
    expect(validatePasswordLength('longenough')).toEqual({
      valid: true,
      minLength: MIN_PASSWORD_LENGTH,
    });
  });

  it('normalizes email addresses', () => {
    expect(normalizeEmail('  User@Example.COM ')).toBe('user@example.com');
  });

  it('defines login lockout defaults', () => {
    expect(MAX_LOGIN_ATTEMPTS).toBeGreaterThan(0);
  });
});
