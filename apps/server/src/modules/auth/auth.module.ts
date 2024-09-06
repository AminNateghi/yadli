import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
// import { UsersModule } from '../users/users.module';
// import { ConfigModule } from '@nestjs/config';
import { HashingService } from './jwt/hashing.service';
import { BcryptService } from './jwt/bcrypt.service';
import { AuthenticationGuard } from './jwt/authentication.guard';
import { AccessTokenGuard } from './jwt/access-token.guard';
// import jwtConfig from './jwt/jwt.config';
import { UsersService } from '../users/users.service';
import { PrismaModule } from '@yadli/prisma';
import { ConfigModule, ConfigService } from '@nestjs/config';
import environment from '../../environments/environment';
// import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    // ConfigModule.forFeature(environment),
    // JwtModule.registerAsync(environment..asProvider())
    // JwtModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('jwtSecretKey'),
        signOptions: {
          expiresIn: configService.get('jwtAccessTokenTtl'),
          audience: configService.get('jwtTokenAudience'),
          issuer: configService.get('jwtTokenIssuer'),
        },
        verifyOptions: { audience: configService.get('jwtTokenAudience'), issuer: configService.get('jwtTokenIssuer') },
      }),
    }),
  ],
  exports: [AuthService],
  providers: [
    AuthService,
    UsersService,
    JwtService,

    {
      provide: HashingService,
      useClass: BcryptService,
    },
    {
      provide: APP_GUARD,
      useClass: AuthenticationGuard,
    },
    AccessTokenGuard,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
