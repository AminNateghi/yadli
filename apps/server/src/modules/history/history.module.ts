import { Module } from '@nestjs/common';
import { HistoryController } from './history.controller';
import { HistoryService } from './history.service';
import { PrismaModule } from '@yadli/prisma';
import { VehicleService } from '../vehicle/vehicle.service';

@Module({
  imports: [PrismaModule],
  controllers: [HistoryController],
  providers: [HistoryService, VehicleService],
  exports: [HistoryService],
})
export class HistoryModule {}
