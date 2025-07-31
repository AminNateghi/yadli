import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import {
  BaseResponse,
  IRequestById,
  IRequestFormVehicleExpense,
  IRequestUpdateVehicleExpense,
  IResponseFormVehicleExpense,
} from '@shared/dist';

@Injectable()
export class ExpenseService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleExpense> {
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

    if (!result) throw new HttpException('Expense record not found', HttpStatus.NOT_FOUND);

    return {
      dateTime: result.dateTime.toISOString(),
      vehicleId: result.vehicleId!,
      expense: result.expense!,
      odometer: result.odometer,
      price: result.price,
      note: result.note!,
      place: result.place!,
    };
  }

  async create(payload: IRequestFormVehicleExpense, userEmail: string): Promise<BaseResponse<null>> {
    const user = await this.checkUser(userEmail);
    const vehicleId = payload.vehicleId || user.defaultVehicle;

    await this.prisma.historyVehicle.create({
      data: {
        historyType: 'Expense',
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        expense: { create: payload.expense },
        vehicle: { connect: { id: vehicleId! } },
      },
    });

    return { data: null, status: HttpStatus.OK };
  }

  async update(payload: IRequestUpdateVehicleExpense, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    await this.prisma.historyVehicle.update({
      where: { id: payload.id },
      data: {
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        expense: { update: { ...payload.expense } },
      },
    });

    return HttpStatus.OK;
  }

  async delete(payload: IRequestById, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });
    return result ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
