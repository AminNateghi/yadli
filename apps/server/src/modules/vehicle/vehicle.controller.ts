import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { VehicleService } from './vehicle.service';

@Controller('vehicle')
export class VehicleController {
  // constructor(private vehicleService: VehicleService) {}

  @Get()
  vehicles(@Req() request: Request) {
    // return this.vehicleService.findAll();
  }

  @Post()
  create() {
    // return this.vehicleService.create(model);
  }
}
