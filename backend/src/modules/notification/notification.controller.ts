import { Body, Controller, Delete, Get, Patch, UnauthorizedException } from '@nestjs/common';
import type { ById } from '@shared/dist';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from './../_orm/prisma.service';
import { NotificationService } from './notification.service';

@AuthGuard(RolesType.User)
@Controller('notification')
export class NotificationController {
  constructor(
    private readonly prisma: PrismaService,
    private notifyService: NotificationService
  ) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Get()
  async list(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.notifyService.list(currentUser.id);
  }

  @Delete()
  async delete(@CurrentUser() user: { email: string }, @Body() payload: ById) {
    await this.checkUser(user.email);
    return this.notifyService.delete(payload);
  }

  @Patch('mark-as-read')
  async markAsRead(@CurrentUser() user: { email: string }, @Body() payload: ById) {
    await this.checkUser(user.email);
    return this.notifyService.markAsRead(payload.id);
  }

  @Patch('mark-all-as-read')
  async markAllAsRead(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.notifyService.markAllAsRead(currentUser.id);
  }

  @Delete('delete-all')
  async deleteAll(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.notifyService.deleteAll(currentUser.id);
  }
}
