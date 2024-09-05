import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtConfig {
  constructor(private configService: ConfigService) {}

  values() {
    return {
      secret: process.env.JWT_SECRET_KEY,
      accessTokenTtl: Number(process.env.JWT_ACCESS_TOKEN_TTL ?? 3600),
      refreshTokenTtl: Number(process.env.JWT_REFRESH_TOKEN_TTL ?? 86400),
      audience: process.env.JWT_TOKEN_AUDIENCE,
      issuer: process.env.JWT_TOKEN_ISSUER,
    };
  }
}
