import { HttpStatus, Injectable, Scope, UnauthorizedException } from '@nestjs/common';
import {
  IResponseUserVehicles,
  IResponseVehicle,
  IVehicle,
  IVehicleUpdate,
  IRequestVehicle,
  BaseResponse,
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

  async details(payload: IRequestVehicle, userEmail: string): Promise<IResponseVehicle | null> {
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

  async create(payload: IVehicle, userEmail: string): Promise<BaseResponse<string> | HttpStatus> {
    const user = await this.checkUser(userEmail);

    if (user) {
      const result = await this.prisma.vehicle.create({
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

      return result ? { data: result.id, status: HttpStatus.OK } : HttpStatus.CONFLICT;
    }

    return HttpStatus.INTERNAL_SERVER_ERROR;
  }

  async update(payload: IVehicleUpdate, userEmail: string): Promise<HttpStatus> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    if (user) {
      await this.prisma.vehicle.update({
        where: {
          id: payload.id,
        },
        data: {
          ...payload,
        },
        select: { id: true },
      });

      return HttpStatus.OK;
    } else {
      return HttpStatus.UNAUTHORIZED;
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
