import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { PrismaModule } from '@yadli/prisma';
import { VehicleService } from '../vehicle/vehicle.service';

@Module({
  imports: [PrismaModule],
  controllers: [DashboardController],
  providers: [DashboardService, VehicleService],
  exports: [DashboardService],
})
export class DashboardModule {}
