import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { HashingService } from './jwt/hashing.service';
import { BcryptService } from './jwt/bcrypt.service';
import { UsersService } from '../users/users.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Environment } from '../../environments/environment.interface';
import { NotificationService } from '../notification/notification.service';
import { AuthenticationGuard } from './jwt/auth.guard';
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderService } from '@modules/reminder/reminder.service';
import { FeedbackService } from '@modules/feedback/feedback.service';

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
    ReminderService,
    FeedbackService,
    {
      provide: HashingService,
      useClass: BcryptService,
    },

    {
      provide: APP_GUARD,
      useClass: AuthenticationGuard,
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
