import { describe, expect, it } from 'vitest';
import { requireSession, isProtectedApiPath } from './guards';
import { AuthError } from './errors';
import type { SessionPayload } from './types';

describe('requireSession', () => {
  const session: SessionPayload = { sub: 'user-1', email: 'owner@example.com' };

  it('returns the session when present', () => {
    expect(requireSession(session)).toEqual(session);
  });

  it('throws AuthError when session is missing', () => {
    expect(() => requireSession(null)).toThrow(AuthError);
  });
});

describe('isProtectedApiPath', () => {
  it('matches protected API prefixes', () => {
    expect(isProtectedApiPath('/api/auth/me')).toBe(true);
    expect(isProtectedApiPath('/api/tasks')).toBe(true);
    expect(isProtectedApiPath('/api/tasks/abc')).toBe(true);
  });

  it('does not match public routes', () => {
    expect(isProtectedApiPath('/api/auth/login')).toBe(false);
    expect(isProtectedApiPath('/api/auth/signup')).toBe(false);
    expect(isProtectedApiPath('/')).toBe(false);
  });
});
