import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IHistory,
  IRequestById,
  IRequestFormVehicleFuel,
  IRequestUpdateVehicleFuel,
  IResponseFormVehicleFuel,
} from '@yadli/domain';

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
      const user = await this.checkUser(userEmail);

      if (!payload.vehicleId) {
        payload.vehicleId = user.defaultVehicle;
      }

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

  async delete(payload: IRequestById, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    // const fuel = await this.prisma.historyFuel.findFirst({
    //   where: { id: payload.id },
    // });
    // let result;
    // if (fuel) {
    //   result = await this.prisma.history.delete({
    //     where: { id: fuel.historyId },
    //   });
    // } else {
    //   return HttpStatus.NOT_FOUND;
    // }

    const result = await this.prisma.history.delete({
      where: { id: payload.id },
    });

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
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
