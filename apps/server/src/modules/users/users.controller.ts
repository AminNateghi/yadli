import { Body, Controller, Get, Patch, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IUser } from '@yadli/domain';

@AuthGuard(AuthType.Bearer)
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  // @Post()
  // @Roles(RolesEnum.Admin)
  // create(@Body() user: CreateUserDto) {
  //   return this.userService.create(user);
  // }

  // @Get()
  // @Roles(RolesEnum.Admin)
  // findAll() {
  //   return this.userService.findAll();
  // }

  @Get('info')
  info(@Request() req) {
    return this.userService.info(req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IUser) {
    return this.userService.update(payload, req.user.sub);
  }
}
