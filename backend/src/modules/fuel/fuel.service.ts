import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../_orm/prisma.service';
import type {
  IRequestById,
  IRequestFormVehicleFuel,
  IRequestUpdateVehicleFuel,
  IResponseFormVehicleFuel,
} from '@shared/dist';

@Injectable()
export class FuelService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleFuel> {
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

    if (!result) throw new HttpException('Fuel record not found', HttpStatus.NOT_FOUND);

    return {
      fuel: result.fuel!,
      dateTime: result.dateTime.toISOString(),
      vehicleId: result.vehicleId!,
      odometer: result.odometer,
      price: result.price,
      note: result.note!,
      place: result.place!,
    };
  }

  async create(payload: IRequestFormVehicleFuel, userEmail: string): Promise<HttpStatus> {
    // const user = await this.checkUser(userEmail);
    Logger.log(userEmail)
    const vehicleId = payload.vehicleId

    await this.prisma.historyVehicle.create({
      data: {
        historyType: 'Fuel',
        dateTime: payload.dateTime,
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        fuel: { create: payload.fuel },
        vehicle: { connect: { id: vehicleId! } },
      },
    });

    return HttpStatus.OK;
  }

  async update(payload: IRequestUpdateVehicleFuel, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    await this.prisma.historyVehicle.update({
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

    return HttpStatus.OK;
  }

  async delete(payload: IRequestById, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });
    return result ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
