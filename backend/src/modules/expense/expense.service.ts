import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from './../_orm/prisma.service';
import { BaseResponse, ById, VehicleExpenseCreate, VehicleExpenseResponse, VehicleExpenseUpdate } from '@shared/dist';

@Injectable()
export class ExpenseService {
  constructor(private readonly prisma: PrismaService, private eventEmitter: EventEmitter2) {}

  async findById(payload: ById): Promise<BaseResponse<VehicleExpenseResponse>> {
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
      success: true,
      data: {
        id: result.id,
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

  async create(payload: VehicleExpenseCreate, defaultVehicleId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.historyVehicle.create({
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

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    // emit event
    this.eventEmitter.emit('reminder.check', defaultVehicleId);

    return { success: true };
  }

  async update(payload: VehicleExpenseUpdate, defaultVehicleId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.historyVehicle.update({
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

    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    // emit event
    this.eventEmitter.emit('reminder.check', defaultVehicleId);

    return { success: true };
  }

  async delete(payload: ById): Promise<HttpStatus> {
    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });
    return result ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
