import { afterEach, describe, expect, it } from 'vitest';
import { getAppEnv, getSessionSecret } from './env';

describe('env', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('returns a dev session secret when unset outside production', () => {
    expect(
      getSessionSecret({
        APP_ENV: 'development',
        NODE_ENV: 'development',
      }),
    ).toBe('dev-session-secret-change-me');
  });

  it('uses SESSION_SECRET when provided', () => {
    expect(
      getSessionSecret({
        APP_ENV: 'development',
        SESSION_SECRET: 'test-secret',
      }),
    ).toBe('test-secret');
  });

  it('throws in production when SESSION_SECRET is missing', () => {
    expect(() =>
      getSessionSecret({
        APP_ENV: 'production',
        NODE_ENV: 'production',
      }),
    ).toThrow('SESSION_SECRET is required in staging and production');
  });

  it('builds the application environment snapshot', () => {
    expect(
      getAppEnv({
        APP_ENV: 'test',
        NODE_ENV: 'test',
        SESSION_SECRET: 'test-secret',
      }),
    ).toEqual({
      appEnv: 'test',
      nodeEnv: 'test',
      sessionSecret: 'test-secret',
      databaseUrl: undefined,
      port: 3000,
    });
  });
});
