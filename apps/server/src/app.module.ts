import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '@yadli/prisma';
import { AuthModule } from './modules/auth/auth.module';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { UsersModule } from './modules/users/users.module';
import { FuelModule } from './modules/fuel/fuel.module';
import { HistoryModule } from './modules/history/history.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { StatusModule } from './modules/status/status.module';
import { EnvironmentConfig } from './modules/auth/jwt/environment.config';

@Module({
  imports: [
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
