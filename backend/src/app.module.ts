import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { PrismaModule } from './modules/_orm/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { UsersModule } from './modules/users/users.module';
import { HistoryModule } from './modules/history/history.module';
import { ReportModule } from './modules/report/report.module';
import { StatusModule } from './modules/status/status.module';
import { FuelModule } from './modules/fuel/fuel.module';
import { ExpenseModule } from './modules/expense/expense.module';
import { ServiceModule } from './modules/service/service.module';
import { ReminderModule } from './modules/reminder/reminder.module';
import { MailerCustomModule } from './modules/notification/mailer.module';
import { NotificationModule } from './modules/notification/notification.module';
import { FeedbackModule } from '@modules/feedback/feedback.module';
import { PanelAuthModule } from './modules-panel/auth/panel-auth.module';
import { PanelUsersModule } from './modules-panel/users/panel-users.module';
import { PanelFeedbackModule } from './modules-panel/feedback/panel-feedback.module';
import environment from './../src/environments/environment';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [environment],
      isGlobal: true,
      cache: true,
    }),
    EventEmitterModule.forRoot(),
    PrismaModule,
    MailerCustomModule,
    StatusModule,
    UsersModule,
    AuthModule,
    ReportModule,
    HistoryModule,
    FuelModule,
    ExpenseModule,
    ServiceModule,
    ReminderModule,
    VehicleModule,
    NotificationModule,
    FeedbackModule,

    // admin panel modules:
    PanelAuthModule,
    PanelUsersModule,
    PanelFeedbackModule,
  ],
})
export class AppModule {}
