import { Body, Controller, Get, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import type { IRequestUserDefault, IUser } from '@shared/dist';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('view')
  view(@CurrentUser() user: { email: string }) {
    return this.userService.view(user.email);
  }

  @Patch('update')
  update(@CurrentUser() user: { email: string }, @Body() payload: IUser) {
    return this.userService.update(payload, user.email);
  }

  @Patch('defaults')
  defaults(@CurrentUser() user: { email: string }, @Body() payload: IRequestUserDefault) {
    return this.userService.updateDefaults(payload, user.email);
  }
}
