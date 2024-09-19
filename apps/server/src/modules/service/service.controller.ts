import { Body, Controller, Delete, Get, Patch, Post, Query, Request } from '@nestjs/common';
import { ServiceService } from './service.service';
import { IRequestById, IRequestFormVehicleService, IRequestUpdateVehicleService } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('service')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Post('create')
  create(@Request() req, @Body() payload: IRequestFormVehicleService) {
    return this.serviceService.create(payload, req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IRequestUpdateVehicleService) {
    return this.serviceService.update(payload, req.user.sub);
  }

  @Get('view')
  view(@Request() req, @Query() payload: IRequestById) {
    return this.serviceService.findById(payload, req.user.sub);
  }

  @Delete('delete')
  delete(@Request() req, @Query() payload: IRequestById) {
    return this.serviceService.delete(payload, req.user.sub);
  }

  @Get('lastOdometer')
  lastOdometer(@Request() req) {
    return this.serviceService.lastOdometer(req.user.sub);
  }
}
