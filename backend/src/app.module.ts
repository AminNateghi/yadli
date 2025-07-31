import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { UsersModule } from './modules/users/users.module';
import { HistoryModule } from './modules/history/history.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { StatusModule } from './modules/status/status.module';
import { FuelModule } from './modules/fuel/fuel.module';
import { ExpenseModule } from './modules/expense/expense.module';
import { ServiceModule } from './modules/service/service.module';
import { MailerCustomModule } from './modules/notification/mailer.module';
import environment from './../src/environments/environment';
import { PrismaModule } from './modules/_orm/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [environment],
      isGlobal: true,
      cache: true,
    }),
    StatusModule,
    PrismaModule,
    AuthModule,
    VehicleModule,
    UsersModule,
    DashboardModule,
    HistoryModule,
    FuelModule,
    ExpenseModule,
    ServiceModule,
    MailerCustomModule,
  ],
})
export class AppModule {}
