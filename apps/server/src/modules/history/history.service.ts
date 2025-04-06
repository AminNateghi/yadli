import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import { IResponseHistory } from '@yadli/domain';
import { VehicleService } from '../vehicle/vehicle.service';

@Injectable()
export class HistoryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly vehicleService: VehicleService,
  ) {}


  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }


  async list(vehicleId: string, userEmail: string): Promise<IResponseHistory> {
    // const user = await this.checkUser(userEmail);
    // vehicleId = vehicleId || user.defaultVehicle;

    // Fetch the vehicle details
    const vehicle = await this.vehicleService.findById({ id: vehicleId }, userEmail);

    // Fetch the history records for the vehicle
    const histories = await this.prisma.historyVehicle.findMany({
      where: { vehicleId },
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
      orderBy: { dateTime: 'desc' },
    });

    return { vehicle, histories };
  }

  /**
   * Retrieves the last recorded odometer value across all vehicles.
   * @param userEmail - The email of the requesting user.
   * @returns The maximum odometer value as a number.
   */
  async lastOdometer(userEmail: string): Promise<number> {
    await this.checkUser(userEmail);

    const result = await this.prisma.historyVehicle.aggregate({
      _max: { odometer: true },
    });

    return result._max.odometer ?? 0; // Default to 0 if no odometer value exists
  }
}
