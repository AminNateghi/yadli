import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { ConfigModule } from '@nestjs/config';
import { HashingService } from './jwt/hashing.service';
import { BcryptService } from './jwt/bcrypt.service';
import { AuthenticationGuard } from './jwt/authentication.guard';
import { AccessTokenGuard } from './jwt/access-token.guard';
import jwtConfig from './jwt/jwt.config';

@Module({
  imports: [UsersModule, ConfigModule.forFeature(jwtConfig), JwtModule.registerAsync(jwtConfig.asProvider())],
  providers: [
    AuthService,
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
  exports: [AuthService, JwtModule, UsersModule],
  controllers: [AuthController],
})
export class AuthModule {}
