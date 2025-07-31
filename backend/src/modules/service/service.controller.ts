import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { ServiceService } from './service.service';
import type { IRequestById, IRequestFormVehicleService, IRequestUpdateVehicleService } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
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
