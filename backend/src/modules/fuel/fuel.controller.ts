import { Body, Controller, Delete, Get, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { FuelService } from './fuel.service';
import type { ById, VehicleFuelCreate, VehicleFuelUpdate } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';

@AuthGuard(RolesType.User)
@Controller('fuel')
export class FuelController {
  constructor(private fuelService: FuelService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: VehicleFuelCreate) {
    const currentUser = await this.checkUser(user.email);
    return this.fuelService.create(payload, currentUser.defaultVehicle!);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: VehicleFuelUpdate) {
    const currentUser = await this.checkUser(user.email);
    return this.fuelService.update(payload, currentUser.defaultVehicle!);
  }

  @Get()
  async view(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.fuelService.findById(payload);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.fuelService.delete(payload);
  }
}
