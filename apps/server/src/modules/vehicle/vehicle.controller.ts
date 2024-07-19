import { Body, Controller, Get, Post, Req, Request, UseGuards } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { IVehicle } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('vehicle')
export class VehicleController {
  constructor(private vehicleService: VehicleService) {}

  @Get('test')
  vehicles() {
    console.log('test');

    return 'ok'
    // return this.vehicleService.findAll();
  }

  @Post()
  create(@Req() req, @Body() model: IVehicle) {
    // return this.vehicleService.create(model, req.);
  }
}
