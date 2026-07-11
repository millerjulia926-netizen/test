export const APP_NAME = 'PRD Ingestion';

export function greet(name: string): string {
  return `Hello, ${name}`;
}

export { getAppEnv, getSessionSecret } from './env';
export type { AppEnv } from './env';

export { ConfigError, loadConfig, parseAppEnvironment } from './config';
export type { AppConfig, AppEnvironment } from './config';

export {
  LOGIN_LOCKOUT_MINUTES,
  MAX_LOGIN_ATTEMPTS,
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  validatePasswordLength,
} from './auth';
export type { AuthErrorCode, User } from './auth';
