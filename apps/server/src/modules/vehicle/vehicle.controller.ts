import { Body, Controller, Get, Post, Request } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { IVehicle } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('vehicle')
export class VehicleController {
  constructor(private vehicleService: VehicleService) {}

  @Get()
  vehicles(@Request() req) {
    console.log(req.user.sub);

    return this.vehicleService.userVehicles(req.user.sub);
  }

  @Post()
  create(@Request() req, @Body() model: IVehicle) {
    return this.vehicleService.create(model, req.user.sub);
  }
}
