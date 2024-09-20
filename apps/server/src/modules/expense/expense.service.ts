import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IRequestById,
  IRequestFormVehicleExpense,
  IRequestUpdateVehicleExpense,
  IResponseFormVehicleExpense,
} from '@yadli/domain';

@Injectable()
export class ExpenseService {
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

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleExpense> {
    try {
      await this.checkUser(userEmail);
      const result = await this.prisma.historyVehicle.findFirst({
        where: { id: payload.id },
        include: {
          expense: {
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
        expense: result.expense,
        odometer: result.odometer,
        price: result.price,
        note: result.note,
        place: result.place,
      };
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async create(payload: IRequestFormVehicleExpense, userEmail: string): Promise<HttpStatus> {
    try {
      const user = await this.checkUser(userEmail);

      if (!payload.vehicleId) {
        payload.vehicleId = user.defaultVehicle;
      }

      await this.prisma.historyVehicle.create({
        data: {
          dateTime: payload.dateTime,
          historyType: 'Expense',
          odometer: payload.odometer,
          price: payload.price,
          note: payload.note,
          place: payload.place,
          expense: {
            create: {
              ...payload.expense,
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

  async update(payload: IRequestUpdateVehicleExpense, userEmail: string): Promise<HttpStatus> {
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
          expense: {
            update: {
              data: {
                ...payload.expense,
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
