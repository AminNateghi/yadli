// import { Environment } from './environment.interface';

// export const environment: Environment = {
//   production: false,
//   databaseUrl: process.env.DATABASE_URL,
//   nodeApiPort: Number(process.env.NODE_API_PORT),
//   jwtSecretKey: process.env.JWT_SECRET_KEY,
//   jwtTokenAudience: process.env.JWT_TOKEN_AUDIENCE,
//   jwtTokenIssuer: process.env.JWT_TOKEN_ISSUER,
//   jwtAccessTokenTtl: Number(process.env.JWT_ACCESS_TOKEN_TTL),
//   jwtRefreshTokenTtl: Number(process.env.JWT_REFRESH_TOKEN_TTL),
// };

export default () => ({
  production: false,
  databaseUrl: process.env.DATABASE_URL,
  nodeApiPort: Number(process.env.NODE_API_PORT),
  jwtSecretKey: process.env.JWT_SECRET_KEY,
  jwtTokenAudience: process.env.JWT_TOKEN_AUDIENCE,
  jwtTokenIssuer: process.env.JWT_TOKEN_ISSUER,
  jwtAccessTokenTtl: Number(process.env.JWT_ACCESS_TOKEN_TTL),
  jwtRefreshTokenTtl: Number(process.env.JWT_REFRESH_TOKEN_TTL),
});
