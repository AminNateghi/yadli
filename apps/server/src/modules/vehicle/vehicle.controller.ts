import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  Patch,
  Post,
  Query,
  Request,
} from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { IVehicle, IVehicleUpdate, IRequestVehicle } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('vehicle')
export class VehicleController {
  constructor(private vehicleService: VehicleService) {}

  @Get('list')
  vehicles(@Request() req) {
    return this.vehicleService.userVehicles(req.user.sub);
  }

  @Post('create')
  create(@Request() req, @Body() payload: IVehicle) {
    return this.vehicleService.create(payload, req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IVehicleUpdate) {
    return this.vehicleService.update(payload, req.user.sub);
  }

  @Get('view')
  view(@Request() req, @Query() payload: IRequestVehicle) {
    return this.vehicleService.findById(payload, req.user.sub);
  }

  @Delete('delete')
  delete(@Request() req, @Query() payload: IRequestVehicle) {
    return this.vehicleService.delete(payload, req.user.sub);
  }
}
