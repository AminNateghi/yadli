import { Body, Controller, Delete, Get, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import type { ById, VehicleExpenseRequest, VehicleExpenseUpdateRequest } from '@shared/dist';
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

  @Post('create')
  async create(@CurrentUser() user: { email: string }, @Body() payload: VehicleExpenseRequest) {
    const currentUser = await this.checkUser(user.email);
    return this.expenseService.create(payload, currentUser.defaultVehicle!);
  }

  @Patch('update')
  async update(@CurrentUser() user: { email: string }, @Body() payload: VehicleExpenseUpdateRequest) {
    await this.checkUser(user.email);
    return this.expenseService.update(payload);
  }

  @Get('view')
  async view(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.expenseService.findById(payload);
  }

  @Delete('delete')
  async delete(@CurrentUser() user: { email: string }, @Query() payload: ById) {
    await this.checkUser(user.email);
    return this.expenseService.delete(payload);
  }
}
