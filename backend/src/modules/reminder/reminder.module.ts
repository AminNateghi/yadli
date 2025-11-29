import { Module } from '@nestjs/common';
import { VehicleService } from '../vehicle/vehicle.service';
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderController } from './reminder.controller';
import { ReminderService } from './reminder.service';

@Module({
  imports: [PrismaModule],
  controllers: [ReminderController],
  providers: [ReminderService, VehicleService],
  exports: [ReminderService],
})
export class ReminderModule {}
