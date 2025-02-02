import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { HashingService } from './jwt/hashing.service';
import { BcryptService } from './jwt/bcrypt.service';
import { AuthenticationGuard } from './jwt/authentication.guard';
import { AccessTokenGuard } from './jwt/access-token.guard';
import { UsersService } from '../users/users.service';
import { PrismaModule } from '@yadli/prisma';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Environment } from '../../environments/environment.interface';
import { NotificationService } from '../notification/notification.service';

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService<Environment>) => ({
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
    NotificationService,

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
