export interface Environment {
  production: boolean;
  databaseUrl: string;
  nodeApiPort: number;
  jwtSecretKey: string;
  jwtTokenAudience: string;
  jwtTokenIssuer: string;
  jwtAccessTokenTtl: number;
  jwtRefreshTokenTtl: number;
}
