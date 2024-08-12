import { PrismaService } from '@yadli/prisma';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { IHistory, IResponseBaseWithData } from '@yadli/domain';

@Injectable()
export class HistoryService {
  constructor(private prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });

    if (!user) {
      throw new UnauthorizedException('access denied!');
    }

    return user;
  }

  async list(vehicleId: string, userEmail: string): Promise<IResponseBaseWithData<IHistory[]>> {
    await this.checkUser(userEmail);
    const result = await this.prisma.history.findMany({
      where: { vehicleId },
      select: {
        id: true,
        historyType: true,
        fuel: {
          select: {
            id: true,
            odometer: true,
            dateTime: true,
            price: true,
            liters: true,
            totalCost: true,
            fullTank: true,
            place: false,
            note: true,
          },
        },
      },
    });
    return { success: true, data: result ?? [] };
  }
}
