import { Controller, Get } from '@nestjs/common';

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
}
