import { PrismaService } from '@yadli/prisma';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { IResponseHistory } from '@yadli/domain';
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

  async list(vehicleId: string, userEmail: string): Promise<IResponseHistory> {
    const user = await this.checkUser(userEmail);

    if (!vehicleId) {
      vehicleId = user.defaultVehicle;
    }
    const vehicle = await this.vehicleService.findById({ id: vehicleId }, userEmail);

    const histories = await this.prisma.history.findMany({
      where: { vehicleId: vehicleId },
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
            place: true,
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
      vehicle: vehicle,
      histories: histories,
    };
  }
}
