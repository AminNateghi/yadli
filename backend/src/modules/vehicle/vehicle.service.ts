import { HttpException, HttpStatus, Injectable, Scope } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import {
  UserVehiclesResponse,
  VehicleRequest,
  VehicleResponse,
  Vehicle,
  BaseResponse,
  VehicleUpdate,
} from '@shared/dist';

@Injectable({ scope: Scope.REQUEST })
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async userVehicles(userId: string): Promise<UserVehiclesResponse[]> {
    const list = await this.prisma.vehicle.findMany({
      where: {
        userId: userId,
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

  async details(payload: VehicleRequest, userId: string): Promise<VehicleResponse | null> {
    const result = await this.prisma.vehicle.findFirst({
      where: { id: payload.id, userId: userId },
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

  async create(payload: Vehicle, userId: string): Promise<BaseResponse<string> | HttpStatus> {
    const result = await this.prisma.vehicle.create({
      data: {
        ...payload,
        user: {
          connect: {
            id: userId,
          },
        },
      },
      select: { id: true },
    });

    return result ? { data: result.id, status: HttpStatus.OK } : HttpStatus.CONFLICT;
  }

  async update(payload: VehicleUpdate): Promise<HttpStatus> {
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
  }

  async delete(payload: VehicleRequest): Promise<HttpStatus> {
    const result = await this.prisma.vehicle.delete({
      where: { id: payload.id },
    });

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }

  async disabled(payload: VehicleRequest): Promise<HttpStatus> {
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

  async default(payload: VehicleRequest, userId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.user.update({
      where: { id: userId },
      data: { defaultVehicle: payload.id },
      select: { id: true },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { status: HttpStatus.OK };
  }
}
