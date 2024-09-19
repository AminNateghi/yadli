import { Controller, Get, Query, Request } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { IRequestHistory } from '@yadli/domain';

@AuthGuard(AuthType.Bearer)
@Controller('history')
export class HistoryController {
  constructor(private historyService: HistoryService) {}

  @Get('list')
  histories(@Request() req, @Query() payload: IRequestHistory) {
    return this.historyService.list(payload.vehicleId, req.user.sub);
  }

  @Get('lastOdometer')
  lastOdometer(@Request() req) {
    return this.historyService.lastOdometer(req.user.sub);
  }
}
