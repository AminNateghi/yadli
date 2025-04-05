import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { IVehicle, IVehicleUpdate, IRequestVehicle } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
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

  @Get('view')
  view(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    return this.vehicleService.findById(payload, user.email);
  }

  @Delete('delete')
  delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    return this.vehicleService.delete(payload, user.email);
  }
}
