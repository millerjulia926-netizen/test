export type AppEnvironment = 'development' | 'staging' | 'production' | 'test';

export type AppConfig = {
  appEnv: AppEnvironment;
  nodeEnv: string;
  sessionSecret: string;
  databaseUrl?: string;
  port: number;
};

export class ConfigError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(issues.join('; '));
    this.name = 'ConfigError';
    this.issues = issues;
  }
}

export function parseAppEnvironment(value: string | undefined): AppEnvironment {
  const normalized = value?.trim().toLowerCase();

  switch (normalized) {
    case 'development':
    case 'dev':
      return 'development';
    case 'staging':
    case 'stage':
      return 'staging';
    case 'production':
    case 'prod':
      return 'production';
    case 'test':
      return 'test';
    default:
      return 'development';
  }
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const appEnv = parseAppEnvironment(env.APP_ENV ?? env.NODE_ENV);
  const issues: string[] = [];

  const sessionSecret = env.SESSION_SECRET?.trim();
  if (!sessionSecret && (appEnv === 'production' || appEnv === 'staging')) {
    issues.push('SESSION_SECRET is required in staging and production');
  }

  const databaseUrl = env.DATABASE_URL?.trim();
  if (!databaseUrl && (appEnv === 'production' || appEnv === 'staging')) {
    issues.push('DATABASE_URL is required in staging and production');
  }

  const portRaw = env.PORT?.trim();
  const port = portRaw ? Number(portRaw) : 3000;
  if (!Number.isInteger(port) || port <= 0) {
    issues.push('PORT must be a positive integer');
  }

  if (issues.length > 0) {
    throw new ConfigError(issues);
  }

  return {
    appEnv,
    nodeEnv: env.NODE_ENV ?? 'development',
    sessionSecret: sessionSecret ?? 'dev-session-secret-change-me',
    databaseUrl,
    port,
  };
}

export function getSessionSecret(env: NodeJS.ProcessEnv = process.env): string {
  return loadConfig(env).sessionSecret;
}

export function getAppEnv(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return loadConfig(env);
}
