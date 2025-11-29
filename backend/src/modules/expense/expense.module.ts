import { Module } from '@nestjs/common';
import { ExpenseController } from './expense.controller';
import { ExpenseService } from './expense.service';
import { PrismaModule } from '../_orm/prisma.module';
import { ReminderService } from './../reminder/reminder.service';

@Module({
  imports: [PrismaModule],
  controllers: [ExpenseController],
  providers: [ExpenseService, ReminderService],
  exports: [ExpenseService],
})
export class ExpenseModule {}
