import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '../_orm/prisma.service';
import type { BaseResponse, ById, VehicleFuelCreate, VehicleFuelResponse, VehicleFuelUpdate } from '@shared/dist';
import { ReminderService } from './../reminder/reminder.service';

@Injectable()
export class FuelService {
  constructor(private readonly prisma: PrismaService, private reminderService: ReminderService) {}

  async findById(payload: ById): Promise<BaseResponse<VehicleFuelResponse>> {
    const result = await this.prisma.historyVehicle.findFirst({
      where: { id: payload.id },
      select: {
        id: true,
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

    if (!result) throw new HttpException('Fuel record not found', HttpStatus.NOT_FOUND);

    return {
      success: true,
      data: {
        id: result.id,
        fuel: result.fuel!,
        dateTime: result.dateTime.toISOString(),
        vehicleId: result.vehicleId!,
        odometer: result.odometer,
        price: result.price,
        note: result.note!,
        place: result.place!,
      },
    };
  }

  async create(payload: VehicleFuelCreate, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const { price = 0, liters = 0, fullTank = false } = payload.fuel || {};

    const result = await this.prisma.historyVehicle.create({
      data: {
        historyType: 'Fuel',
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        fuel: {
          create: {
            price,
            liters,
            fullTank,
          },
        },
        vehicle: { connect: { id: defaultVehicleId } },
      },
    });

    // update reminders
    this.reminderService.updateRemindersAfterService(defaultVehicleId, payload.dateTime, payload.odometer);

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  async update(payload: VehicleFuelUpdate, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const result = await this.prisma.historyVehicle.update({
      where: { id: payload.id },
      data: {
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        note: payload.note,
        place: payload.place,
        price: payload.price,
        fuel: { update: { ...payload.fuel } },
      },
    });

    // update reminders
    this.reminderService.updateRemindersAfterService(defaultVehicleId, payload.dateTime, payload.odometer);

    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });

    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }
}
