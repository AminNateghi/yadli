import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IRequestById,
  IRequestFormVehicleFuel,
  IRequestUpdateVehicleFuel,
  IResponseBaseWithData,
  IResponseFormVehicleFuel,
  IResponseUserVehicles,
} from '@yadli/domain';
import { HistoryType } from '@prisma/client';

@Injectable()
export class FuelService {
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

  async userVehicles(userEmail: string): Promise<IResponseBaseWithData<IResponseUserVehicles[]>> {
    try {
      const user = await this.checkUser(userEmail);

      const result = await this.prisma.vehicle.findMany({
        where: { userId: user.id },
        select: {
          id: true,
          name: true,
          brandName: true,
        },
      });
      return { success: true, data: result ?? [] };
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleFuel> {
    try {
      await this.checkUser(userEmail);
      const result = await this.prisma.history.findFirst({
        where: { id: payload.id },
        include: {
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
      });

      return {
        dateTime: result.dateTime.toISOString(),
        vehicleId: result.vehicleId,
        fuel: result.fuel,
      };
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async create(payload: IRequestFormVehicleFuel, userEmail: string): Promise<HttpStatus> {
    try {
      await this.checkUser(userEmail);
      await this.prisma.history.create({
        data: {
          dateTime: payload.dateTime,
          historyType: 'Fuel',
          fuel: {
            create: {
              ...payload.fuel,
            },
          },
          vehicle: {
            connect: {
              id: payload.vehicleId,
            },
          },
        },
        select: { id: true },
      });

      return HttpStatus.OK;
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async update(payload: IRequestUpdateVehicleFuel, userEmail: string): Promise<HttpStatus> {
    try {
      await this.checkUser(userEmail);
      await this.prisma.history.update({
        where: {
          id: payload.id,
        },
        data: {
          dateTime: payload.dateTime,
          fuel: {
            update: {
              data: {
                ...payload.fuel,
              },
            },
          },
        },
      });

      return HttpStatus.OK;
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async lastOdometer(userEmail: string): Promise<number> {
    try {
      await this.checkUser(userEmail);
      const result = await this.prisma.historyFuel.aggregate({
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
