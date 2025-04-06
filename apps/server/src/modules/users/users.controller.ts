import { Body, Controller, Get, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IRequestUserDefault, IUser } from '@yadli/domain';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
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
