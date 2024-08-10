import { Controller, Get, Request } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('history')
export class HistoryController {
  constructor(private historyService: HistoryService) {}

  @Get('list')
  histories(@Request() req, vehicleId: string) {
    return this.historyService.list(vehicleId, req.user.sub);
  }
}
