import { Controller, Get, UnauthorizedException } from '@nestjs/common';
import { ReportService } from './report.service';
import { AuthGuard, RolesType } from '../auth/jwt/roles.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';
import { PrismaService } from '../_orm/prisma.service';
import { ReportSummaryDto } from '@shared/dist';

@AuthGuard(RolesType.User)
@Controller('report')
export class ReportController {
  constructor(private reportService: ReportService, private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  @Get('summary')
  async summary(@CurrentUser() user: { email: string }): Promise<ReportSummaryDto> {
    const currentUser = await this.checkUser(user.email);
    return await this.reportService.Summary(currentUser.defaultVehicle!);
  }
}
