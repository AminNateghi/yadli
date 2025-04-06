import { Controller, Get, Query } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IRequestHistory } from '@yadli/domain';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('history')
export class HistoryController {
  constructor(private historyService: HistoryService) {}

  @Get('list')
  histories(@CurrentUser() user: { email: string }, @Query() payload: IRequestHistory) {
    return this.historyService.list(payload.vehicleId, user.email);
  }

  @Get('lastOdometer')
  lastOdometer(@CurrentUser() user: { email: string }) {
    return this.historyService.lastOdometer(user.email);
  }
}
