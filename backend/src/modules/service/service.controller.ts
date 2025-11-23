import { Body, Controller, Delete, Get, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { ServiceService } from './service.service';
import type { ById, VehicleServiceDto, VehicleServiceUpdateDto } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';

@AuthGuard(RolesType.User)
@Controller('service')
export class ServiceController {
  constructor(private serviceService: ServiceService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: VehicleServiceDto) {
    const currentUser = await this.checkUser(user.email);
    return this.serviceService.create(payload, currentUser.email);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: VehicleServiceUpdateDto) {
    const currentUser = await this.checkUser(user.email);
    return this.serviceService.update(payload, currentUser.email);
  }

  @Get()
  async view(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    const currentUser = await this.checkUser(user.email);
    return this.serviceService.findById(payload, currentUser.email);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    const currentUser = await this.checkUser(user.email);
    return this.serviceService.delete(payload, currentUser.email);
  }
}
