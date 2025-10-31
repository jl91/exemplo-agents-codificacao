export const environment = {
  production: false,
  apiUrl: '/api',
  appName: 'CRUD Usuários - Dev',
  enableDebug: true,
  logLevel: 'debug' as const,
};

export type Environment = typeof environment;
