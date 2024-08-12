import { PrismaService } from '@yadli/prisma';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { IResponseBaseWithData, IResponseHistory } from '@yadli/domain';
import { VehicleService } from '../vehicle/vehicle.service';

@Injectable()
export class HistoryService {
  constructor(private prisma: PrismaService, private vehicleService: VehicleService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });

    if (!user) {
      throw new UnauthorizedException('access denied!');
    }

    return user;
  }

  async list(vehicleId: string, userEmail: string): Promise<IResponseBaseWithData<IResponseHistory>> {
    await this.checkUser(userEmail);
    const vehicle = await this.vehicleService.findById({ id: vehicleId }, userEmail);

    const histories = await this.prisma.history.findMany({
      where: { vehicleId },
      select: {
        id: true,
        historyType: true,
        dateTime: true,
        fuel: {
          select: {
            id: true,
            odometer: true,
            price: true,
            liters: true,
            totalCost: true,
            fullTank: true,
            place: false,
            note: true,
          },
        },
      },
      take: 100,
      orderBy: {
        dateTime: 'desc',
      },
    });

    return {
      success: true,
      data: {
        vehicle: vehicle.data,
        histories: histories,
      },
    };
  }
}
