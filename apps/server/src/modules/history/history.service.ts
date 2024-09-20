import { PrismaService } from '@yadli/prisma';
import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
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

    const histories = await this.prisma.historyVehicle.findMany({
      where: { vehicleId: vehicleId },
      select: {
        id: true,
        historyType: true,
        dateTime: true,
        note: true,
        place: true,
        odometer: true,
        price: true,
        fuel: {
          select: {
            id: true,
            price: true,
            liters: true,
            fullTank: true,
          },
        },
        expense: {
          select: {
            type: true,
          },
        },
        service: {
          select: {
            type: true,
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

  async lastOdometer(userEmail: string): Promise<number> {
    try {
      await this.checkUser(userEmail);
      const result = await this.prisma.historyVehicle.aggregate({
        _max: {
          odometer: true,
        },
      });

      return result._max.odometer;
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
