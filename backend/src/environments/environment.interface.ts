export interface Environment {
  production: boolean;
  host: string;
  databaseUrl: string;
  nodeApiPort: number;

  // jwt variables
  jwtSecretKey: string;
  jwtTokenAudience: string;
  jwtTokenIssuer: string;
  jwtAccessTokenTtl: number;
  jwtRefreshTokenTtl: number;

  // mailer variables
  mailerHost: string;
  mailerPort: number;
  mailerIsSecure: boolean;
  mailerAuthUser: string;
  mailerAuthPassword: string;

  panelUserName: string;
  panelPassword: string;
  panelEmail: string;
}
