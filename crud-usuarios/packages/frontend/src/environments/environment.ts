export const environment = {
  production: true,
  apiUrl: '/api',
  appName: 'CRUD Usuários',
  enableDebug: false,
  logLevel: 'error' as const,
};

export type Environment = typeof environment;
