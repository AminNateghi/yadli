import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { FuelService } from './fuel.service';
import { IRequestById, IRequestFormVehicleFuel, IRequestUpdateVehicleFuel } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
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
