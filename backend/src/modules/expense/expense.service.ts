import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import { BaseResponse, ById, VehicleExpenseUpdateRequest, VehicleExpenseRequest } from '@shared/dist';

@Injectable()
export class ExpenseService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(payload: ById): Promise<BaseResponse<VehicleExpenseRequest>> {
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
      status: HttpStatus.OK,
      data: {
        dateTime: result.dateTime.toISOString(),
        vehicleId: result.vehicleId!,
        expense: result.expense!,
        odometer: result.odometer,
        price: result.price,
        note: result.note!,
        place: result.place!,
      },
    };
  }

  async create(payload: VehicleExpenseRequest, defaultVehicleId: string): Promise<BaseResponse<null>> {
    await this.prisma.historyVehicle.create({
      data: {
        historyType: 'Expense',
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        expense: { create: payload.expense },
        vehicle: { connect: { id: defaultVehicleId } },
      },
    });

    return { data: null, status: HttpStatus.OK };
  }

  async update(payload: VehicleExpenseUpdateRequest): Promise<HttpStatus> {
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

  async delete(payload: ById): Promise<HttpStatus> {
    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });
    return result ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
