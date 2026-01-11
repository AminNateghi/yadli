import { Environment } from './environment.interface';

export default (): Environment => ({
  production: false,

  host: process.env['HOST']!,
  databaseUrl: process.env['DATABASE_URL']!,
  nodeApiPort: Number(process.env['NODE_API_PORT']),

  // jwt configurations
  jwtSecretKey: process.env['JWT_SECRET_KEY']!,
  jwtTokenAudience: process.env['JWT_TOKEN_AUDIENCE']!,
  jwtTokenIssuer: process.env['JWT_TOKEN_ISSUER']!,
  jwtAccessTokenTtl: Number(process.env['JWT_ACCESS_TOKEN_TTL']),
  jwtRefreshTokenTtl: Number(process.env['JWT_REFRESH_TOKEN_TTL']),

  // mailer configurations
  mailerHost: process.env['MAILER_HOST']!,
  mailerPort: Number(process.env['MAILER_PORT']),
  mailerIsSecure: Boolean(process.env['MAILER_SECURE']),
  mailerAuthUser: process.env['MAILER_AUTH_USER']!,
  mailerAuthPassword: process.env['MAILER_AUTH_PASSWORD']!,

  // admin panel
  panelUserName: process.env['PANEL_USERNAME']!,
  panelPassword: process.env['PANEL_PASSWORD']!,
  panelEmail: process.env['PANEL_EMAIL']!,
});
