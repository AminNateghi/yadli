import { Body, Controller, Get, Patch, Post, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IChangePassword, IUser } from '@yadli/domain';

@AuthGuard(AuthType.Bearer)
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('info')
  info(@Request() req) {
    return this.userService.info(req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IUser) {
    return this.userService.update(payload, req.user.sub);
  }

  @Post('changePassword')
  changePassword(@Request() req, @Body() payload: IChangePassword) {
    return this.userService.changePassword(payload, req.user.sub);
  }
}
