import { HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../_orm/prisma.service';
import type {
  IRequestById,
  IRequestFormVehicleService,
  IRequestUpdateVehicleService,
  IResponseFormVehicleService,
} from '@shared/dist';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  async findById(payload: IRequestById, userEmail: string): Promise<IResponseFormVehicleService | null> {
    await this.checkUser(userEmail);

    const resultHistory = await this.prisma.historyVehicle.findFirst({
      where: { id: payload.id },
      include: {
        service: { select: { id: true, type: true } },
      },
    });

    if (!resultHistory) return null;

    return {
      dateTime: resultHistory.dateTime.toISOString(),
      vehicleId: resultHistory.vehicleId!,
      service: resultHistory.service!,
      odometer: resultHistory.odometer!,
      price: resultHistory.price,
      note: resultHistory.note!,
      place: resultHistory.place!,
    };
  }

  async create(payload: IRequestFormVehicleService, userEmail: string): Promise<HttpStatus> {
    const user = await this.checkUser(userEmail);
    const vehicleId = payload.vehicleId || user.defaultVehicle;

    await this.prisma.historyVehicle.create({
      data: {
        dateTime: payload.dateTime,
        historyType: 'Service',
        odometer: payload.odometer,
        price: payload.price,
        note: payload.note,
        place: payload.place,
        service: { create: payload.service },
        vehicle: { connect: { id: vehicleId! } },
      },
    });

    return HttpStatus.OK;
  }

  async update(payload: IRequestUpdateVehicleService, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    await this.prisma.historyVehicle.update({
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

    return HttpStatus.OK;
  }

  async delete(payload: IRequestById, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    const result = await this.prisma.historyVehicle.delete({ where: { id: payload.id } });
    return result ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
