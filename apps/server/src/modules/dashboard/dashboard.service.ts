import { PrismaService } from '@yadli/prisma';
import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { IStats, IRequestStats } from '@yadli/domain';

@Injectable()
export class DashboardService {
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

  async stats(payload: IRequestStats, userEmail: string): Promise<IStats> {
    await this.checkUser(userEmail);

    if(!payload.vehicleId) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR)
    }

    const data = await this.prisma.history.findMany({
      where: { vehicleId: payload.vehicleId, historyType: 'Fuel' },
      select: {
        dateTime: true,
        fuel: {
          select: {
            odometer: true,
            liters: true,
            totalCost: true,
            fullTank: true,
          },
        },
      },
      orderBy: {
        dateTime: 'desc',
      },
    });

    let totalCost = 0;
    let totalDistance = 0;
    let totalFillUps = 0;
    let totalFillQuality = 0;
    let totalCostKm = 0;
    let fuelAverage = 0;
    let fuelCostAverageDay = 0;
    let fuelCostAverageMonth = 0;
    let fuelCostAverageKm = 0;
    let lastFuelCost = 0;
    let lastFuelQuality = 0;
    let totalFuelFill = 0;

    const distance = await this.prisma.historyFuel.aggregate({
      _max: {
        odometer: true,
      },
      _min: {
        odometer: true,
      },
    });

    const length = data.length;
    data.map(item => {
      totalCost += item.fuel.totalCost;
      totalFillUps += item.fuel.fullTank ? 1 : 0;
      totalFillQuality += item.fuel.liters;
      fuelAverage += item.fuel.liters;
      fuelCostAverageDay += item.fuel.totalCost;
      fuelCostAverageMonth += item.fuel.totalCost;
    });

    totalFuelFill = length;
    fuelAverage = fuelAverage / length;
    fuelCostAverageDay = Math.round(fuelCostAverageDay / length);
    fuelCostAverageMonth = Math.round(fuelCostAverageMonth / 30);
    totalDistance = distance._max.odometer - distance._min.odometer;
    totalCostKm = Math.floor(totalCost / totalDistance);
    fuelCostAverageKm = Math.round(fuelAverage / totalDistance);
    lastFuelCost = data.at(0).fuel.totalCost;
    lastFuelQuality = data.at(0).fuel.liters;

    return {
      totalCost,
      totalDistance,
      totalFillUps,
      totalFillQuality,
      totalFuelFill,
      totalCostKm,
      fuelAverage,
      fuelCostAverageDay,
      fuelCostAverageMonth,
      fuelCostAverageKm,
      lastFuelCost,
      lastFuelQuality,
    };
  }
}
