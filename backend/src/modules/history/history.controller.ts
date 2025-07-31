import { Controller, Get, Query } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import type { IRequestHistory } from '@shared/dist';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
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
