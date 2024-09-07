import { Controller, Get, HttpCode, HttpStatus, Query, Request } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IRequestStats } from '@yadli/domain';

@AuthGuard(AuthType.Bearer)
@Controller('dashboard')
export class DashboardController {
  constructor(private historyService: DashboardService) {}

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  histories(@Request() req, @Query() payload: IRequestStats) {
    return this.historyService.stats(payload, req.user.sub);
  }
}
