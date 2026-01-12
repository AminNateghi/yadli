import { Body, Controller, Get, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import type { UserResponseDto } from '@shared/dist';

@AuthGuard(RolesType.User)
@Controller('user')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  async view(@CurrentUser() user: { email: string }) {
    return this.userService.view(user.email);
  }

  @Patch()
  update(@CurrentUser() user: { email: string }, @Body() payload: UserResponseDto) {
    return this.userService.update(payload, user.email);
  }
}
