import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import type { ById, ReminderCompleteDto, ReminderCreateDto, ReminderUpdateDto } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';
import { ReminderService } from './reminder.service';

@AuthGuard(RolesType.User)
@Controller('reminder')
export class ReminderController {
  constructor(private reminderService: ReminderService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: ReminderCreateDto) {
    const currentUser = await this.checkUser(user.email);
    return this.reminderService.create(payload, currentUser.defaultVehicle!);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: ReminderUpdateDto) {
    const currentUser = await this.checkUser(user.email);
    return this.reminderService.update(payload, currentUser.defaultVehicle!);
  }

  @Get()
  async list(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.reminderService.list(currentUser.defaultVehicle!);
  }

  @Get(':id')
  async view(@CurrentUser() user: { email: string }, @Param() payload: ById) {
    await this.checkUser(user.email);
    return this.reminderService.findById(payload);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.reminderService.delete(payload);
  }

  @Post('complete')
  async complete(@CurrentUser() user: { email: string }, @Body() payload: ReminderCompleteDto) {
    const currentUser = await this.checkUser(user.email);
    return this.reminderService.complete(currentUser.email, payload, currentUser.defaultVehicle!);
  }
}
