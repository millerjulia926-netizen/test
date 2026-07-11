import { describe, expect, it } from 'vitest';
import { loadConfig } from '@test/shared';

describe('CI config smoke', () => {
  it('boots with env-provided values for the active profile', () => {
    const appEnv = process.env.APP_ENV ?? 'development';
    const config = loadConfig({
      APP_ENV: appEnv,
      NODE_ENV: process.env.NODE_ENV ?? appEnv,
      SESSION_SECRET: process.env.SESSION_SECRET,
      DATABASE_URL: process.env.DATABASE_URL,
      PORT: process.env.PORT,
    });

    expect(config.appEnv).toBe(
      appEnv === 'dev'
        ? 'development'
        : appEnv === 'stage'
          ? 'staging'
          : appEnv === 'prod'
            ? 'production'
            : appEnv,
    );
    expect(config.sessionSecret.length).toBeGreaterThan(0);
    expect(config.port).toBeGreaterThan(0);
  });
});
