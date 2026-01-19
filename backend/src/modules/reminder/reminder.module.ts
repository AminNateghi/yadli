import { Module } from '@nestjs/common';
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderController } from './reminder.controller';
import { ReminderService } from './reminder.service';
import { NotificationService } from '@modules/notification/notification.service';

@Module({
  imports: [PrismaModule],
  controllers: [ReminderController],
  providers: [ReminderService, NotificationService],
  exports: [ReminderService],
})
export class ReminderModule {}
