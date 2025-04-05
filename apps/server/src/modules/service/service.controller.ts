import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { ServiceService } from './service.service';
import { IRequestById, IRequestFormVehicleService, IRequestUpdateVehicleService } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('service')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Post('create')
  create(@CurrentUser() user: { email: string }, @Body() payload: IRequestFormVehicleService) {
    return this.serviceService.create(payload, user.email);
  }

  @Patch('update')
  update(@CurrentUser() user: { email: string }, @Body() payload: IRequestUpdateVehicleService) {
    return this.serviceService.update(payload, user.email);
  }

  @Get('view')
  view(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.serviceService.findById(payload, user.email);
  }

  @Delete('delete')
  delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.serviceService.delete(payload, user.email);
  }
}
