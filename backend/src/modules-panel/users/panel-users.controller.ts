import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { ById, PanelUserNotificationDto } from '@shared/dist';
import { PanelUsersService } from './panel-users.service';
import { AuthGuard, RolesType } from '@modules/auth/jwt/roles.decorator';

@AuthGuard(RolesType.Admin)
@Controller('panel/user')
export class PanelUsersController {
  constructor(private readonly userService: PanelUsersService) {}

  @Get('count')
  async count() {
    return this.userService.count();
  }

  @Get()
  async list() {
    return this.userService.list();
  }

  @Get(':id')
  async view(@Param() payload: ById) {
    return this.userService.view(payload.id);
  }

  @Post('notification')
  async notification(@Body() payload: PanelUserNotificationDto) {
    return this.userService.notification(payload);
  }
}
