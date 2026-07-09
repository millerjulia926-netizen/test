import { describe, expect, it } from 'vitest';
import { createSessionToken, validateSessionToken } from './session';

const secret = 'test-session-secret';

describe('session tokens', () => {
  it('creates and validates a session token', async () => {
    const token = await createSessionToken({ sub: 'user-1', email: 'owner@example.com' }, secret);

    const session = await validateSessionToken(token, secret);
    expect(session).toEqual({ sub: 'user-1', email: 'owner@example.com' });
  });

  it('returns null for invalid tokens', async () => {
    expect(await validateSessionToken('not-a-token', secret)).toBeNull();
    expect(await validateSessionToken(null, secret)).toBeNull();
  });

  it('returns null when signed with a different secret', async () => {
    const token = await createSessionToken({ sub: 'user-1', email: 'owner@example.com' }, secret);

    expect(await validateSessionToken(token, 'other-secret')).toBeNull();
  });
});
