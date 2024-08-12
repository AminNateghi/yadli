import { Injectable, UnauthorizedException } from '@nestjs/common';
import {
  IRequestVehicleFuel,
  IResponseBase,
  IResponseBaseWithData,
  IResponseUserVehicles,
  IResponseVehicle,
  IVehicleUpdate,
  IRequestVehicle,
} from '@yadli/domain';
import { PrismaService } from '@yadli/prisma';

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

  async userVehicles(userEmail: string): Promise<IResponseBaseWithData<IResponseUserVehicles[]>> {
    const user = await this.checkUser(userEmail);
    const result = await this.prisma.vehicle.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        name: true,
        brandName: true,
      },
    });
    return { success: true, data: result ?? [] };
  }

  async findById(payload: IRequestVehicle, userEmail: string): Promise<IResponseBaseWithData<IResponseVehicle>> {
    const user = await this.checkUser(userEmail);
    const result = await this.prisma.vehicle.findFirst({
      where: { id: payload.id, userId: user.id },
      select: {
        id: true,
        name: true,
        brandName: true,
        modelName: true,
        year: true,
        licenseNo: true,
        vin: true,
        fuelType: true,
        tankCapacity: true,
        note: true,
      },
    });

    return { success: Boolean(result.id), data: result };
  }

  async create(payload: IRequestVehicleFuel, userEmail: string): Promise<IResponseBase> {
    await this.checkUser(userEmail);

    const result = await this.prisma.history.create({
      data: {
        dateTime: payload.dateTime,
        historyType: 'Fuel',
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

    return { success: Boolean(result.id) };
  }

  async update(payload: IVehicleUpdate, userEmail: string): Promise<IResponseBase> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    if (user) {
      const result = await this.prisma.vehicle.update({
        where: {
          id: payload.id,
        },
        data: {
          ...payload,
        },
        select: { id: true },
      });

      return { success: Boolean(result.id) };
    } else {
      return { success: false, message: 'current user not permission to update!' };
    }
  }
}
