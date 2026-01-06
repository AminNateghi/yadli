import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import type {
  BaseResponse,
  History,
  HistoryResponse,
  VehicleFuelExtra,
  VehicleLastExpenseResponse,
  VehicleLastFuelResponse,
  VehicleLastServiceResponse,
} from '@shared/dist';
import { VehicleService } from '../vehicle/vehicle.service';
import { PrismaService } from '../_orm/prisma.service';

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService, private readonly vehicleService: VehicleService) {}

  async list(vehicleId: string, userId: string): Promise<HistoryResponse> {
    // Fetch user info
    const user = await this.prisma.user.findFirst({
      where: { id: userId },
      select: { createdAt: true },
    });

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

    const result: History[] = [];

    for (let i = 0; i < histories.length; i++) {
      const current = histories[i];
      let distance = 0; // General distance (from immediate previous record)

      // Calculate general distance from the immediately preceding record (chronologically older)
      if (i < histories.length - 1) {
        const prevRecord = histories[i + 1];
        distance = current.odometer - prevRecord.odometer;
      }

      // Prepare Fuel Specific Data
      let fuelData: VehicleFuelExtra | null = current.fuel ? { ...current.fuel } : null;

      if (current.historyType === 'Fuel' && current.fuel) {
        // Find the previous FUEL record specifically to calculate efficiency
        // We slice from i + 1 to search only older records
        const prevFuelRecord = histories.slice(i + 1).find(h => h.historyType === 'Fuel');

        if (prevFuelRecord) {
          const fuelDistance = current.odometer - prevFuelRecord.odometer;

          // Avoid division by zero
          const avgConsumption = fuelDistance > 0 ? (current.fuel.liters / fuelDistance) * 100 : 0;

          // Add calculated fields to the fuel object
          fuelData = {
            ...current.fuel,
            distance: fuelDistance,
            avgConsumption: parseFloat(avgConsumption.toFixed(1)),
          };
        } else {
          // First fuel record or previous not found in fetched limit
          fuelData = {
            ...current.fuel,
            distance: 0,
            avgConsumption: 0,
          };
        }
      }

      result.push({
        ...current,
        distance, // Distance since last EVENT (Fuel, Service, or Expense)
        fuel: fuelData as any, // Cast to any or extend your Type definition to support the new fields
      });
    }

    // Add user Register time (Genesis Block)
    result.push({
      dateTime: user?.createdAt!,
      id: '',
      historyType: 'Notification',
      distance: 0,
      odometer: 0,
      price: 0,
      place: null,
      note: 'register',
      fuel: null,
      expense: null,
      service: null,
    });

    return {
      vehicle,
      histories: result,
    };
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
      where: { vehicleId: defaultVehicleId, historyType: 'Fuel' },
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

    if (!result) throw new HttpException('Last fuel record not found', HttpStatus.NO_CONTENT);

    const transformedResult: VehicleLastFuelResponse = {
      price: result.price,
      dateTime: result.dateTime.toISOString(),
      fullTank: result.fuel?.fullTank!,
      liters: result.fuel?.liters!,
      fuelType: result.vehicle?.fuelType!,
    };

    return { data: transformedResult, success: true };
  }

  async lastExpense(defaultVehicleId: string): Promise<BaseResponse<VehicleLastExpenseResponse>> {
    const result = await this.prisma.historyVehicle.findFirst({
      where: {
        vehicleId: defaultVehicleId,
        historyType: 'Expense',
        expense: { NOT: [{ type: 'Buy' }, { type: 'Sell' }] },
      },

      orderBy: { dateTime: 'desc' },
      select: {
        price: true,
        dateTime: true,
        expense: {
          select: {
            type: true,
          },
        },
      },
    });

    if (!result) throw new HttpException('Last expense record not found', HttpStatus.NO_CONTENT);

    const transformedResult: VehicleLastExpenseResponse = {
      price: result.price,
      dateTime: result.dateTime.toISOString(),
      expenseType: result.expense?.type!,
    };

    return { data: transformedResult, success: true };
  }

  async lastService(defaultVehicleId: string): Promise<BaseResponse<VehicleLastServiceResponse>> {
    const result = await this.prisma.historyVehicle.findFirst({
      where: {
        vehicleId: defaultVehicleId,
        historyType: 'Service',
      },

      orderBy: { dateTime: 'desc' },
      select: {
        price: true,
        dateTime: true,
        service: {
          select: {
            type: true,
          },
        },
      },
    });

    if (!result) throw new HttpException('Last service record not found', HttpStatus.NO_CONTENT);

    const transformedResult: VehicleLastServiceResponse = {
      price: result.price,
      dateTime: result.dateTime.toISOString(),
      serviceType: result.service?.type!,
    };

    return { data: transformedResult, success: true };
  }
}
