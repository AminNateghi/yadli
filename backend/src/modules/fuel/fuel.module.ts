import { Module } from "@nestjs/common";
import { FuelController } from "./fuel.controller";
import { FuelService } from "./fuel.service";
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderService } from "./../reminder/reminder.service";

@Module({
  imports: [PrismaModule],
  controllers: [FuelController],
  providers: [FuelService, ReminderService],
  exports: [FuelService]
})
export class FuelModule { }
