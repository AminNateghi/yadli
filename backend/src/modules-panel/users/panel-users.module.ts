import { Module } from '@nestjs/common';
import { PanelUsersController } from './panel-users.controller';
import { PanelUsersService } from './panel-users.service';
import { PrismaModule } from '@modules/_orm/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PanelUsersController],
  providers: [PanelUsersService],
  exports: [PanelUsersService],
})
export class PanelUsersModule {}
