import { InjectionToken } from '@angular/core';

import { LOG_LEVEL } from './logger/log-level';

export interface EnvConfig {
  production: boolean;
  apiUrl: string;
  logLevel: LOG_LEVEL;
}

export const ENV_CONFIG = new InjectionToken<EnvConfig>('ENV_CONFIG');
