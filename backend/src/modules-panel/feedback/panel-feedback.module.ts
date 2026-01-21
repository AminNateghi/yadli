import { Module } from '@nestjs/common';
import { PanelFeedbackController } from './panel-feedback.controller';
import { PanelFeedbackService } from './panel-feedback.service';
import { PrismaModule } from '@modules/_orm/prisma.module';
import { NotificationService } from '@modules/notification/notification.service';

@Module({
  imports: [PrismaModule],
  controllers: [PanelFeedbackController],
  providers: [PanelFeedbackService, NotificationService],
  exports: [PanelFeedbackService],
})
export class PanelFeedbackModule {}
