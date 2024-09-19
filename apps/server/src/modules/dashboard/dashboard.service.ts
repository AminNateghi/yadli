import { PrismaService } from '@yadli/prisma';
import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { IStats, IRequestStats } from '@yadli/domain';
import { VehicleService } from '../vehicle/vehicle.service';

@Injectable()
export class DashboardService {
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

  async stats(payload: IRequestStats, userEmail: string): Promise<IStats> {
    await this.checkUser(userEmail);
    try {
      if (!payload.vehicleId) {
        throw new HttpException('', HttpStatus.BAD_REQUEST);
      }

      const vehicle = await this.vehicleService.findById({ id: payload.vehicleId }, userEmail);

      const history = await this.prisma.historyVehicle.findMany({
        where: { vehicleId: payload.vehicleId },
        select: {
          dateTime: true,
          odometer: true,
          price: true,
          historyType: true,
          fuel: {
            select: {
              liters: true,
              price: true,
              fullTank: true,
            },
          },
          expense: {
            select: {
              type: true,
            },
          },
        },
        orderBy: {
          dateTime: 'desc',
        },
      });

      if (history.length <= 0) {
        throw new HttpException('', HttpStatus.NO_CONTENT);
      }

      let fuelCount = 0;

      let totalCost = 0;
      let totalDistance = 0;
      let totalFillUps = 0;
      let totalFillQuality = 0;
      let totalCostKm = 0;
      let fuelAverage = 0;
      let fuelCostAverageDay = 0;
      let fuelCostAverageMonth = 0;
      let fuelCostAverageKm = 0;
      let totalFuelFill = 0;

      let expenseOtherCount = 0;
      let expenseFineCount = 0;
      let expenseReimbursementCount = 0;
      let expenseInsurancesCount = 0;
      let expenseParkingCount = 0;
      let expenseTaxCount = 0;
      let expenseTollsCount = 0;
      let expenseRegistrationCount = 0;

      let expenseOtherTotalCost = 0;
      let expenseFineTotalCost = 0;
      let expenseReimbursementTotalCost = 0;
      let expenseInsurancesTotalCost = 0;
      let expenseParkingTotalCost = 0;
      let expenseTaxTotalCost = 0;
      let expenseTollsTotalCost = 0;
      let expenseRegistrationTotalCost = 0;

      const distance = await this.prisma.historyVehicle.aggregate({
        _max: {
          odometer: true,
        },
        _min: {
          odometer: true,
        },
      });

      const length = history.length;
      history.map(item => {
        totalCost += item.price;
        fuelCostAverageDay += item.price;
        fuelCostAverageMonth += item.price;

        if (item.fuel && item.historyType === 'Fuel') {
          fuelCount += 1;
          totalFillUps += item.fuel.fullTank ? 1 : 0;
          totalFillQuality += item.fuel.liters;
        }

        if (item.expense && item.historyType === 'Expense') {
          expenseFineCount += item.expense.type === 'Fine' ? 1 : 0;
          expenseInsurancesCount += item.expense.type === 'Insurances' ? 1 : 0;
          expenseOtherCount += item.expense.type === 'Other' ? 1 : 0;
          expenseParkingCount += item.expense.type === 'Parking' ? 1 : 0;
          expenseRegistrationCount += item.expense.type === 'Registration' ? 1 : 0;
          expenseReimbursementCount += item.expense.type === 'Reimbursement' ? 1 : 0;
          expenseTaxCount += item.expense.type === 'Tax' ? 1 : 0;
          expenseTollsCount += item.expense.type === 'Tolls' ? 1 : 0;

          expenseFineTotalCost += item.expense.type === 'Fine' ? item.price : 0;
          expenseInsurancesTotalCost += item.expense.type === 'Insurances' ? item.price : 0;
          expenseOtherTotalCost += item.expense.type === 'Other' ? item.price : 0;
          expenseParkingTotalCost += item.expense.type === 'Parking' ? item.price : 0;
          expenseRegistrationTotalCost += item.expense.type === 'Registration' ? item.price : 0;
          expenseReimbursementTotalCost += item.expense.type === 'Reimbursement' ? item.price : 0;
          expenseTaxTotalCost += item.expense.type === 'Tax' ? item.price : 0;
          expenseTollsTotalCost += item.expense.type === 'Tolls' ? item.price : 0;
        }
      });

      totalFuelFill = fuelCount;
      totalDistance = distance._max.odometer - distance._min.odometer;
      fuelAverage = Number(((totalFillQuality / totalDistance) * 100).toFixed(1));
      fuelCostAverageDay = Number((fuelCostAverageDay / length).toFixed(1));
      fuelCostAverageMonth = Number((fuelCostAverageMonth / 30).toFixed(1));
      totalCostKm = Math.floor(totalCost / totalDistance);
      fuelCostAverageKm = Number((totalDistance / totalCost).toFixed(1));

      return {
        vehicle,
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

        expenseOtherCount,
        expenseFineCount,
        expenseReimbursementCount,
        expenseInsurancesCount,
        expenseParkingCount,
        expenseTaxCount,
        expenseTollsCount,
        expenseRegistrationCount,

        expenseOtherTotalCost,
        expenseFineTotalCost,
        expenseReimbursementTotalCost,
        expenseInsurancesTotalCost,
        expenseParkingTotalCost,
        expenseTaxTotalCost,
        expenseTollsTotalCost,
        expenseRegistrationTotalCost,
      };
    } catch (error) {
      Logger.log(error);
      throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
