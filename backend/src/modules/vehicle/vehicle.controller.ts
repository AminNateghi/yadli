import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import type { IVehicle, IVehicleUpdate, IRequestVehicle } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
@Controller('vehicle')
export class VehicleController {
  constructor(private vehicleService: VehicleService) {}

  @Get('list')
  vehicles(@CurrentUser() user: { email: string }) {
    return this.vehicleService.userVehicles(user.email);
  }

  @Post('create')
  create(@CurrentUser() user: { email: string }, @Body() payload: IVehicle) {
    return this.vehicleService.create(payload, user.email);
  }

  @Patch('update')
  update(@CurrentUser() user: { email: string }, @Body() payload: IVehicleUpdate) {
    return this.vehicleService.update(payload, user.email);
  }

  @Get('details')
  view(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    return this.vehicleService.details(payload, user.email);
  }

  @Delete()
  delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    return this.vehicleService.delete(payload, user.email);
  }

  @Patch('disabled')
  disabled(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    return this.vehicleService.disabled(payload, user.email);
  }
}
