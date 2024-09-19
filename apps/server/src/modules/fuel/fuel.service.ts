import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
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
      const result = await this.prisma.historyVehicle.findFirst({
        where: { id: payload.id },
        select: {
          odometer: true,
          note: true,
          place: true,
          price: true,
          dateTime: true,
          vehicleId: true,
          fuel: {
            select: {
              id: true,
              price: true,
              liters: true,
              fullTank: true,
            },
          },
        },
      });

      return {
        fuel: result.fuel,
        dateTime: result.dateTime.toISOString(),
        vehicleId: result.vehicleId,
        odometer: result.odometer,
        price: result.price,
        note: result.note,
        place: result.place,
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

      await this.prisma.historyVehicle.create({
        data: {
          historyType: 'Fuel',
          dateTime: payload.dateTime,
          odometer: payload.odometer,
          price: payload.price,
          note: payload.note,
          place: payload.place,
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

      await this.prisma.historyVehicle.update({
        where: {
          id: payload.id,
        },
        data: {
          dateTime: payload.dateTime,
          odometer: payload.odometer,
          note: payload.note,
          place: payload.place,
          price: payload.price,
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

    const result = await this.prisma.historyVehicle.delete({
      where: { id: payload.id },
    });

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
