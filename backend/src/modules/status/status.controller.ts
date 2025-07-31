import { Controller, Get } from '@nestjs/common';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';

@AuthGuard(RolesType.Public)
@Controller('status')
export class StatusController {
  startTime: number;

  constructor() {
    this.startTime = Date.now();
  }

  @Get('check')
  async get() {
    const now = Date.now();
    return {
      success: true,
      status: 'online',
      uptime: Number((now - this.startTime) / 1000).toFixed(0),
    };
  }

  @Get('test')
  test (){
    return 'test'
  }
}
