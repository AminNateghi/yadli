import { Module } from '@nestjs/common';
import { PanelUsersController } from './panel-users.controller';
import { PanelUsersService } from './panel-users.service';
import { PrismaModule } from '@modules/_orm/prisma.module';
import { NotificationService } from '@modules/notification/notification.service';

@Module({
  imports: [PrismaModule],
  controllers: [PanelUsersController],
  providers: [PanelUsersService, NotificationService],
  exports: [PanelUsersService],
})
export class PanelUsersModule {}
