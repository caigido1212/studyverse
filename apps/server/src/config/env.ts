export interface ServerConfig {
  port: number;
  corsOrigin: string;
  aiTutorDailyLimit: number;
}

export function loadServerConfig(): ServerConfig {
  return {
    port: Number(process.env.PORT ?? 4000),
    corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    aiTutorDailyLimit: Number(process.env.AI_TUTOR_DAILY_LIMIT ?? 20),
  };
}
