import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import type { BaseResponse, IResponseHistory, VehicleLastFuelResponse } from '@shared/dist';
import { VehicleService } from '../vehicle/vehicle.service';
import { PrismaService } from '../_orm/prisma.service';

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService, private readonly vehicleService: VehicleService) {}

  async list(vehicleId: string, userId: string): Promise<IResponseHistory> {
    // Fetch the vehicle details
    const vehicle = await this.vehicleService.details({ id: vehicleId }, userId);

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
   * Retrieves the last recorded odometer value
   * @param userEmail - The email of the requesting user.
   * @returns The maximum odometer value as a number.
   */
  async lastOdometer(defaultVehicleId: string): Promise<number> {
    const result = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true },
    });

    return result._max.odometer ?? 0; // Default to 0 if no odometer value exists
  }

  async lastFuel(defaultVehicleId: string): Promise<BaseResponse<VehicleLastFuelResponse>> {
    const result = await this.prisma.historyVehicle.findFirst({
      where: { vehicleId: defaultVehicleId },
      orderBy: { dateTime: 'desc' },
      select: {
        price: true,
        dateTime: true,
        vehicle: {
          select: {
            fuelType: true,
          },
        },
        fuel: {
          select: {
            liters: true,
            fullTank: true,
          },
        },
      },
    });

    if (!result) throw new HttpException('Last fuel record not found', HttpStatus.NOT_FOUND);

    const transformedResult: VehicleLastFuelResponse = {
      price: result.price,
      dateTime: result.dateTime.toISOString(),
      fullTank: result.fuel?.fullTank!,
      liters: result.fuel?.liters!,
      fuelType: result.vehicle?.fuelType!,
    };

    return { data: transformedResult, status: HttpStatus.OK };
  }
}
