export {
  ConfigError,
  getAppEnv,
  getSessionSecret,
  loadConfig,
  parseAppEnvironment,
} from './config';
export type { AppConfig, AppEnvironment } from './config';

// Backward-compatible alias used by earlier scaffolding.
export type AppEnv = import('./config').AppConfig;
