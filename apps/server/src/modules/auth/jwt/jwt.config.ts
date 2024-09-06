import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtConfig {
  constructor(private configService: ConfigService) {}

  values() {
    return {
      secret: this.configService.get<string>('JWT_SECRET_KEY'),
      accessTokenTtl: Number(this.configService.get<number>('JWT_ACCESS_TOKEN_TTL') ?? 3600),
      refreshTokenTtl: Number(this.configService.get<number>('JWT_REFRESH_TOKEN_TTL') ?? 86400),
      audience: this.configService.get<string>('JWT_TOKEN_AUDIENCE'),
      issuer: this.configService.get<string>('JWT_TOKEN_ISSUER'),
    };
  }
}
