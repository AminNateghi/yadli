import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) { }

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

  // @Get('info')
  // @Roles(RolesEnum.User)
  // info(@Req() request: Request) {
  //   return this.userService.userInfo(request);
  // }

  // @Put()
  // @Roles(RolesEnum.User)
  // update(@Body() model: UpdateUserDto, @Req() request: Request) {
  //   return this.userService.update(request, model);
  // }
}
