import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { FuelService } from './fuel.service';
import type { IRequestById, IRequestFormVehicleFuel, IRequestUpdateVehicleFuel } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(RolesType.User)
@Controller('fuel')
export class FuelController {
  constructor(private fuelService: FuelService) {}

  @Post('create')
  create(@CurrentUser() user: { email: string }, @Body() payload: IRequestFormVehicleFuel) {
    return this.fuelService.create(payload, user.email);
  }

  @Patch('update')
  update(@CurrentUser() user: { email: string }, @Body() payload: IRequestUpdateVehicleFuel) {
    return this.fuelService.update(payload, user.email);
  }

  @Get('view')
  view(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.fuelService.findById(payload, user.email);
  }

  @Delete('delete')
  delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.fuelService.delete(payload, user.email);
  }
}
