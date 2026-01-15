import { Body, Controller, Get, Patch, Post, UnauthorizedException } from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from '../_orm/prisma.service';
import type { ById, FeedbackCreateDto } from '@shared/dist';

@AuthGuard(RolesType.User)
@Controller('feedback')
export class FeedbackController {
  constructor(private feedbackService: FeedbackService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Get()
  async list(@CurrentUser() user: { email: string }) {
    const currentUser = await this.checkUser(user.email);
    return this.feedbackService.list(currentUser.id);
  }

  @Post()
  async create(@CurrentUser() user: { email: string }, @Body() payload: FeedbackCreateDto) {
    const currentUser = await this.checkUser(user.email);
    return await this.feedbackService.create(payload, currentUser.id);
  }

  @Patch('mark-as-read')
  async markAsRead(@CurrentUser() user: { email: string }, @Body() payload: ById) {
    await this.checkUser(user.email);
    return this.feedbackService.markAsRead(payload.id);
  }
}
