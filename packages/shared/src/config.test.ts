import { afterEach, describe, expect, it } from 'vitest';
import { ConfigError, loadConfig, parseAppEnvironment } from './config';

describe('config', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('parses supported environment aliases', () => {
    expect(parseAppEnvironment('dev')).toBe('development');
    expect(parseAppEnvironment('stage')).toBe('staging');
    expect(parseAppEnvironment('prod')).toBe('production');
    expect(parseAppEnvironment(undefined)).toBe('development');
  });

  it('loads development defaults without required secrets', () => {
    const config = loadConfig({
      APP_ENV: 'development',
      NODE_ENV: 'development',
    });

    expect(config).toEqual({
      appEnv: 'development',
      nodeEnv: 'development',
      sessionSecret: 'dev-session-secret-change-me',
      databaseUrl: undefined,
      port: 3000,
    });
  });

  it('requires secrets in staging and production', () => {
    expect(() => loadConfig({ APP_ENV: 'staging' })).toThrow(ConfigError);
    expect(() => loadConfig({ APP_ENV: 'production' })).toThrow(ConfigError);

    try {
      loadConfig({ APP_ENV: 'production' });
    } catch (error) {
      expect(error).toBeInstanceOf(ConfigError);
      expect((error as ConfigError).issues).toEqual(
        expect.arrayContaining([
          'SESSION_SECRET is required in staging and production',
          'DATABASE_URL is required in staging and production',
        ]),
      );
    }
  });

  it('rejects invalid port values', () => {
    expect(() =>
      loadConfig({
        APP_ENV: 'development',
        PORT: '0',
      }),
    ).toThrow('PORT must be a positive integer');
  });

  it('loads a fully configured production profile', () => {
    const config = loadConfig({
      APP_ENV: 'production',
      NODE_ENV: 'production',
      SESSION_SECRET: 'prod-secret',
      DATABASE_URL: 'postgresql://prod:prod@db:5432/app',
      PORT: '8080',
    });

    expect(config).toEqual({
      appEnv: 'production',
      nodeEnv: 'production',
      sessionSecret: 'prod-secret',
      databaseUrl: 'postgresql://prod:prod@db:5432/app',
      port: 8080,
    });
  });
});
