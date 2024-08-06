import { Controller, Get, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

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

  // @Put()
  // @Roles(RolesEnum.User)
  // update(@Body() model: UpdateUserDto, @Req() request: Request) {
  //   return this.userService.update(request, model);
  // }
}
