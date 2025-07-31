import { HttpStatus, Injectable, Scope, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import {
  IResponseUserVehicles,
  IRequestVehicle,
  IResponseVehicle,
  IVehicle,
  BaseResponse,
  IVehicleUpdate,
} from '@shared/dist';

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

    const list = await this.prisma.vehicle.findMany({
      where: {
        userId: user.id,
      },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        name: true,
        brandName: true,
        disabled: true,
      },
    });
    return list ?? [];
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
        disabled: true,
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

  async disabled(payload: IRequestVehicle, userEmail: string): Promise<HttpStatus> {
    await this.checkUser(userEmail);

    const vehicle = await this.prisma.vehicle.findFirst({
      where: { id: payload.id },
      select: {
        disabled: true,
      },
    });

    const result = await this.prisma.vehicle.update({
      where: { id: payload.id },
      data: { disabled: !Boolean(vehicle?.disabled) },
      select: { id: true },
    });

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
