import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaModule } from '../_orm/prisma.module';
import { HashingService } from '../auth/jwt/hashing.service';
import { BcryptService } from '../auth/jwt/bcrypt.service';
import { NotificationService } from './../notification/notification.service';
import { ReminderService } from './../reminder/reminder.service';
import { FeedbackService } from '@modules/feedback/feedback.service';

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [
    UsersService,
    NotificationService,
    ReminderService,
    FeedbackService,
    {
      provide: HashingService,
      useClass: BcryptService,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}
