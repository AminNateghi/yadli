import { Body, Controller, Get, Patch, Post, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IChangePassword, IRequestUserDefault, IUser } from '@yadli/domain';

@AuthGuard(AuthType.Bearer)
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('view')
  view(@Request() req) {
    return this.userService.view(req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IUser) {
    return this.userService.update(payload, req.user.sub);
  }

  @Post('changePassword')
  changePassword(@Request() req, @Body() payload: IChangePassword) {
    return this.userService.changePassword(payload, req.user.sub);
  }

  @Patch('defaults')
  defaults(@Request() req, @Body() payload: IRequestUserDefault) {
    console.log(payload);

    return this.userService.updateDefaults(payload, req.user.sub);
  }
}
