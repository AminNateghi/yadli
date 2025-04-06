import { HttpStatus, Injectable, Scope, UnauthorizedException } from '@nestjs/common';
import {
  IResponseBase,
  IResponseUserVehicles,
  IResponseVehicle,
  IVehicle,
  IVehicleUpdate,
  IRequestVehicle,
} from '@yadli/domain';
import { PrismaService } from '@yadli/prisma';

@Injectable({ scope: Scope.REQUEST })
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      include: {
        vehicles: {
          select: {
            id: true,
            name: true,
            brandName: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('access denied!');
    }

    return user;
  }

  async userVehicles(userEmail: string): Promise<IResponseUserVehicles[]> {
    const user = await this.checkUser(userEmail);

    if (!user.defaultVehicle && user.vehicles.length > 0) {
      await this.prisma.user.update({
        where: {
          email: userEmail,
        },
        data: {
          defaultVehicle: user.vehicles[0].id,
        },
        select: { email: true },
      });
    }
    return user.vehicles ?? [];
  }

  async findById(payload: IRequestVehicle, userEmail: string): Promise<IResponseVehicle | null> {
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

    return result;
  }

  async create(payload: IVehicle, userEmail: string): Promise<IResponseBase> {
    let result = false;
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    if (user) {
      const resultVehicle = await this.prisma.vehicle.create({
        data: {
          ...payload,
          user: {
            connect: {
              id: user.id,
            },
          },
        },
        select: { id: true },
      });

      result = resultVehicle ? true : false;
    }

    return { success: result };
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

  async delete(payload: IRequestVehicle, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    const result = await this.prisma.vehicle.delete({
      where: { id: payload.id },
    });

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
