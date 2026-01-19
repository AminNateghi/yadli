import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { PanelAuthService } from './panel-auth.service';
import { PanelAuthController } from './panel-auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Environment } from '../../environments/environment.interface';
import { PrismaModule } from '@modules/_orm/prisma.module';
import { AuthenticationGuard } from '@modules/auth/jwt/auth.guard';
import { BcryptService } from '@modules/auth/jwt/bcrypt.service';
import { HashingService } from '@modules/auth/jwt/hashing.service';
import { NotificationService } from '@modules/notification/notification.service';
import { UsersService } from '@modules/users/users.service';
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
  exports: [PanelAuthService],
  providers: [
    PanelAuthService,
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
  controllers: [PanelAuthController],
})
export class PanelAuthModule {}
