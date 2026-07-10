import { afterEach, describe, expect, it } from 'vitest';
import { getAppEnv, getSessionSecret } from './env';

describe('env', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('returns a dev session secret when unset outside production', () => {
    delete process.env.SESSION_SECRET;
    process.env.NODE_ENV = 'development';

    expect(getSessionSecret()).toBe('dev-session-secret-change-me');
  });

  it('uses SESSION_SECRET when provided', () => {
    process.env.SESSION_SECRET = 'test-secret';

    expect(getSessionSecret()).toBe('test-secret');
  });

  it('throws in production when SESSION_SECRET is missing', () => {
    delete process.env.SESSION_SECRET;
    process.env.NODE_ENV = 'production';

    expect(() => getSessionSecret()).toThrow('SESSION_SECRET must be set in production');
  });

  it('builds the application environment snapshot', () => {
    process.env.SESSION_SECRET = 'test-secret';
    process.env.NODE_ENV = 'test';

    expect(getAppEnv()).toEqual({
      nodeEnv: 'test',
      sessionSecret: 'test-secret',
    });
  });
});
