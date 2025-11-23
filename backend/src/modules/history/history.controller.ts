import { Controller, Get, UnauthorizedException } from '@nestjs/common';
import { HistoryService } from './history.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';

@AuthGuard(RolesType.User)
@Controller('history')
export class HistoryController {
  constructor(private historyService: HistoryService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Get()
  async histories(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.historyService.list(currentUser.defaultVehicle!, currentUser.id);
  }

  @Get('last-odometer')
  async lastOdometer(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.historyService.lastOdometer(currentUser.defaultVehicle!);
  }

  @Get('last-fuel')
  async lastFuel(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.historyService.lastFuel(currentUser.defaultVehicle!);
  }

  @Get('last-expense')
  async lastExpense(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.historyService.lastExpense(currentUser.defaultVehicle!);
  }

  @Get('last-service')
  async lastService(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.historyService.lastService(currentUser.defaultVehicle!);
  }
}
