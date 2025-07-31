import { Controller, Get, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import type { IRequestStats } from '@shared/dist';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
@Controller('dashboard')
export class DashboardController {
  constructor(private historyService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  histories(@CurrentUser() user: { email: string }, @Query() payload: IRequestStats) {
    return this.historyService.stats(payload, user.email);
  }
}
