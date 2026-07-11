import { describe, expect, it } from 'vitest';
import { loadConfig } from './config';

const profiles = [
  {
    name: 'development',
    env: {
      APP_ENV: 'development',
      NODE_ENV: 'development',
    },
  },
  {
    name: 'staging',
    env: {
      APP_ENV: 'staging',
      NODE_ENV: 'production',
      SESSION_SECRET: 'staging-secret',
      DATABASE_URL: 'postgresql://staging:staging@localhost:5432/app',
      PORT: '3000',
    },
  },
  {
    name: 'production',
    env: {
      APP_ENV: 'production',
      NODE_ENV: 'production',
      SESSION_SECRET: 'production-secret',
      DATABASE_URL: 'postgresql://prod:prod@db:5432/app',
      PORT: '3000',
    },
  },
] as const;

describe('config profile smoke', () => {
  for (const profile of profiles) {
    it(`boots with the ${profile.name} environment profile`, () => {
      const config = loadConfig(profile.env);

      expect(config.appEnv).toBe(profile.name);
      expect(config.sessionSecret.length).toBeGreaterThan(0);
      expect(config.port).toBeGreaterThan(0);
    });
  }
});
