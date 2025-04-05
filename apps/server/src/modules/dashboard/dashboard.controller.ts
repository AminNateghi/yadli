import { Controller, Get, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IRequestStats } from '@yadli/domain';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('dashboard')
export class DashboardController {
  constructor(private historyService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  histories(@CurrentUser() user: { email: string }, @Query() payload: IRequestStats) {
    return this.historyService.stats(payload, user.email);
  }
}
