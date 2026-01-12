import { Controller, Get, Param } from '@nestjs/common';
import { PanelUsersService } from './panel-users.service';
import type { ById } from '@shared/dist';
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
}
