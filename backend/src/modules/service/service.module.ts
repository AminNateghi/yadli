import { Module } from '@nestjs/common';
import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderService } from './../reminder/reminder.service';

@Module({
  imports: [PrismaModule],
  controllers: [ServiceController],
  providers: [ServiceService, ReminderService],
  exports: [ServiceService],
})
export class ServiceModule {}
