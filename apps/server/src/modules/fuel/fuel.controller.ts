import { Body, Controller, Get, Patch, Post, Query, Request } from '@nestjs/common';
import { FuelService } from './fuel.service';
import { IRequestVehicleFuel, IVehicleUpdate, IRequestVehicle } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('fuel')
export class FuelController {
  constructor(private fuelService: FuelService) {}

  @Get('list')
  vehicles(@Request() req) {
    return this.fuelService.userVehicles(req.user.sub);
  }

  @Post('create')
  create(@Request() req, @Body() payload: IRequestVehicleFuel) {
    return this.fuelService.create(payload, req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IVehicleUpdate) {
    return this.fuelService.update(payload, req.user.sub);
  }

  @Get('view')
  view(@Request() req, @Query() payload: IRequestVehicle) {
    return this.fuelService.findById(payload, req.user.sub);
  }
}
