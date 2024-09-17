import { Body, Controller, Delete, Get, Patch, Post, Query, Request } from '@nestjs/common';
import { FuelService } from './fuel.service';
import { IRequestById, IRequestFormVehicleFuel, IRequestUpdateVehicleFuel } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('fuel')
export class FuelController {
  constructor(private fuelService: FuelService) {}

  @Post('create')
  create(@Request() req, @Body() payload: IRequestFormVehicleFuel) {
    return this.fuelService.create(payload, req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IRequestUpdateVehicleFuel) {
    return this.fuelService.update(payload, req.user.sub);
  }

  @Get('view')
  view(@Request() req, @Query() payload: IRequestById) {
    return this.fuelService.findById(payload, req.user.sub);
  }

  @Delete('delete')
  delete(@Request() req, @Query() payload: IRequestById) {
    return this.fuelService.delete(payload, req.user.sub);
  }

  @Get('lastOdometer')
  lastOdometer(@Request() req) {
    return this.fuelService.lastOdometer(req.user.sub);
  }
}
