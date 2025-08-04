import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import type { IVehicle, IVehicleUpdate, IRequestVehicle } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';

@AuthGuard(RolesType.User)
@Controller('vehicle')
export class VehicleController {
  constructor(private vehicleService: VehicleService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Get()
  async vehicles(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.userVehicles(currentUser.id);
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: IVehicle) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.create(payload, currentUser.id);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: IVehicleUpdate) {
    await this.checkUser(user.email);
    return this.vehicleService.update(payload);
  }

  @Get(':id')
  async view(@CurrentUser() user: { email: string }, @Param() payload: IRequestVehicle) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.details({ id: payload.id }, currentUser.id);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    await this.checkUser(user.email);
    return this.vehicleService.delete(payload);
  }

  @Patch('disabled')
  async disabled(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    await this.checkUser(user.email);
    return this.vehicleService.disabled(payload);
  }

  @Post('default')
  async default(@CurrentUser() user: { email: string }, @Query() payload: IRequestVehicle) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.default(payload, currentUser.id);
  }
}
