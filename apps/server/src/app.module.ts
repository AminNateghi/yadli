import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from '@yadli/prisma';
import { AuthModule } from './modules/auth/auth.module';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { UsersModule } from './modules/users/users.module';
import { FuelModule } from './modules/fuel/fuel.module';
import { HistoryModule } from './modules/history/history.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { StatusModule } from './modules/status/status.module';
import { EnvironmentConfig } from './modules/auth/jwt/environment.config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: async () => ({
        secret: process.env.JWT_SECRET_KEY,
        signOptions: {
          expiresIn: process.env.JWT_ACCESS_TOKEN_TTL,
          audience: process.env.JWT_TOKEN_AUDIENCE,
          issuer: process.env.JWT_TOKEN_ISSUER,
        },
        verifyOptions: { audience: process.env.JWT_TOKEN_AUDIENCE, issuer: process.env.JWT_TOKEN_ISSUER },
      }),
    }),
    ConfigModule.forRoot({
      load: [EnvironmentConfig],
      isGlobal: true,
    }),
    PrismaModule,
    StatusModule,
    AuthModule,
    VehicleModule,
    UsersModule,
    FuelModule,
    HistoryModule,
    DashboardModule,
  ],
})
export class AppModule {}
