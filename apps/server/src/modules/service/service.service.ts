import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IRequestById,
  IRequestFormVehicleService,
  IRequestUpdateVehicleService,
  IResponseFormVehicleService,
} from '@yadli/domain';

@Injectable()
export class ServiceService {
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

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleService> {
    try {
      await this.checkUser(userEmail);
      const result = await this.prisma.historyVehicle.findFirst({
        where: { id: payload.id },
        include: {
          service: {
            select: {
              id: true,
              type: true,
            },
          },
        },
      });

      return {
        dateTime: result.dateTime.toISOString(),
        vehicleId: result.vehicleId,
        service: result.service,
        odometer: result.odometer,
        price: result.price,
        note: result.note,
        place: result.place,

      };
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async create(payload: IRequestFormVehicleService, userEmail: string): Promise<HttpStatus> {
    try {
      const user = await this.checkUser(userEmail);

      if (!payload.vehicleId) {
        payload.vehicleId = user.defaultVehicle;
      }

      await this.prisma.historyVehicle.create({
        data: {
          dateTime: payload.dateTime,
          historyType: 'Service',
          odometer: payload.odometer,
          price: payload.price,
          note: payload.note,
          place: payload.place,
          service: {
            create: {
              ...payload.service,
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

  async update(payload: IRequestUpdateVehicleService, userEmail: string): Promise<HttpStatus> {
    try {
      await this.checkUser(userEmail);

      await this.prisma.historyVehicle.update({
        where: {
          id: payload.id,
        },
        data: {
          dateTime: payload.dateTime,
          odometer: payload.odometer,
          price: payload.price,
          place: payload.place,
          note: payload.note,
          service: {
            update: {
              data: {
                ...payload.service,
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
