import { Body, Controller, Delete, Get, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import type { ById, VehicleExpenseForm, VehicleExpenseUpdateRequest } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';

@AuthGuard(RolesType.User)
@Controller('expense')
export class ExpenseController {
  constructor(private expenseService: ExpenseService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: VehicleExpenseForm) {
    const currentUser = await this.checkUser(user.email);
    return this.expenseService.create(payload, currentUser.defaultVehicle!);
  }

  @Patch()
  async update(@CurrentUser() user: { email: string }, @Body() payload: VehicleExpenseUpdateRequest) {
    const currentUser = await this.checkUser(user.email);
    return this.expenseService.update(payload, currentUser.defaultVehicle!);
  }

  @Get()
  async view(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.expenseService.findById(payload);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.expenseService.delete(payload);
  }
}
