import { Module } from '@nestjs/common';
import { HistoryController } from './history.controller';
import { HistoryService } from './history.service';
import { VehicleService } from '../vehicle/vehicle.service';
import { PrismaModule } from '../_orm/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [HistoryController],
  providers: [HistoryService, VehicleService],
  exports: [HistoryService],
})
export class HistoryModule {}
