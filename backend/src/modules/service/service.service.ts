import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '../_orm/prisma.service';
import type { BaseResponse, ById, VehicleServiceDto, VehicleServiceUpdateDto } from '@shared/dist';
import { ReminderService } from './../reminder/reminder.service';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService, private reminderService: ReminderService) {}

  async findById(payload: ById): Promise<BaseResponse<VehicleServiceUpdateDto | null>> {
    const resultHistory = await this.prisma.historyVehicle.findFirst({
      where: { id: payload.id },
      include: {
        service: { select: { id: true, type: true } },
      },
    });

    if (!resultHistory) return { success: false, data: null };

    return {
      success: true,
      data: {
        id: resultHistory.id,
        dateTime: resultHistory.dateTime.toISOString(),
        vehicleId: resultHistory.vehicleId!,
        service: resultHistory.service!,
        odometer: resultHistory.odometer!,
        price: resultHistory.price,
        note: resultHistory.note!,
        place: resultHistory.place!,
      },
    };
  }

  async create(payload: VehicleServiceDto, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const result = await this.prisma.historyVehicle.create({
      data: {
        dateTime: payload.dateTime,
        historyType: 'Service',
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        service: { create: payload.service },
        vehicle: { connect: { id: defaultVehicleId } },
      },
    });

    // update reminders
    this.reminderService.updateRemindersAfterService(defaultVehicleId, payload.dateTime, payload.odometer);

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  async update(payload: VehicleServiceUpdateDto, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const result = await this.prisma.historyVehicle.update({
      where: { id: payload.id },
      data: {
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        place: payload.place,
        note: payload.note,
        service: { update: { ...payload.service } },
      },
    });

    // update reminders
    this.reminderService.updateRemindersAfterService(defaultVehicleId, payload.dateTime, payload.odometer);

    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });

    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }
}
