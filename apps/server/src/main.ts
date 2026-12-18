import { SERVER_MODULES } from './app.module';
import { loadServerConfig } from './config/env';

export function bootstrapInfo(): string {
  const config = loadServerConfig();
  return `STUDYVERSE Server Blueprint ready on port ${config.port} (${SERVER_MODULES.length} modules registered)`;
}
