import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import type { ById, Vehicle, VehicleUpdate } from '@shared/dist';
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
  async create(@CurrentUser() user: { email: string }, @Body() payload: Vehicle) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.create(payload, currentUser.id);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: VehicleUpdate) {
    await this.checkUser(user.email);
    return this.vehicleService.update(payload);
  }

  @Get(':id')
  async view(@CurrentUser() user: { email: string }, @Param() payload: ById) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.details({ id: payload.id }, currentUser.id);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.delete(payload, currentUser.id);
  }

  @Patch('disabled')
  async disabled(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.vehicleService.disabled(payload);
  }

  @Get('default')
  async default(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.default(currentUser.id);
  }

  @Post('default-update')
  async defaultUpdate(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    const currentUser = await this.checkUser(user.email);
    return this.vehicleService.defaultUpdate(payload, currentUser.id);
  }
}
