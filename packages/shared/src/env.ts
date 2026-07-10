export type AppEnv = {
  nodeEnv: string;
  sessionSecret: string;
};

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET must be set in production');
    }
    return 'dev-session-secret-change-me';
  }
  return secret;
}

export function getAppEnv(): AppEnv {
  return {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    sessionSecret: getSessionSecret(),
  };
}
