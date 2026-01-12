import { Module } from '@nestjs/common';
import { PanelUsersController } from './panel-users.controller';
import { PanelUsersService } from './panel-users.service';
import { PrismaModule } from '@modules/_orm/prisma.module';
import { HashingService } from '@modules/auth/jwt/hashing.service';
import { BcryptService } from '@modules/auth/jwt/bcrypt.service';

@Module({
  imports: [PrismaModule],
  controllers: [PanelUsersController],
  providers: [
    PanelUsersService,
    {
      provide: HashingService,
      useClass: BcryptService,
    },
  ],
  exports: [PanelUsersService],
})
export class PanelUsersModule {}
