import { HttpException, HttpStatus, Injectable, Scope } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import {
  UserVehiclesResponse,
  VehicleResponse,
  Vehicle,
  BaseResponse,
  VehicleUpdate,
  ById,
  VehicleItem,
} from '@shared/dist';

@Injectable({ scope: Scope.REQUEST })
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async userVehicles(userId: string): Promise<UserVehiclesResponse> {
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
        fuelType: true,
        tankCapacity: true,
      },
    });
    const defaultV = (await this.default(userId)).data;

    return { vehicles: list, defaultVehicle: defaultV! };
  }

  async details(payload: ById, userId: string): Promise<VehicleResponse | null> {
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

    // set new vehicle as default
    this.defaultUpdate({ id: result.id }, userId);

    return result ? { data: result.id, success: true } : HttpStatus.CONFLICT;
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

  async delete(payload: ById, userId: string): Promise<HttpStatus> {
    const user = await this.prisma.user.findFirst({ where: { id: userId } });
    if (user?.defaultVehicle == payload.id) {
      // set default vehicle as null
      this.defaultUpdate({ id: '' }, userId);
    }
    const result = await this.prisma.vehicle.delete({
      where: { id: payload.id },
    });

    const userVehicle = await this.userVehicles(userId);
    if (userVehicle?.vehicles?.length > 0) {
      // set default vehicle
      this.defaultUpdate({ id: userVehicle.vehicles[userVehicle?.vehicles.length - 1].id }, userId);
    }

    return result?.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
  }

  async disabled(payload: ById): Promise<HttpStatus> {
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

  async default(userId: string): Promise<BaseResponse<VehicleItem | null>> {
    const user = await this.prisma.user.findFirst({
      where: { id: userId },
      select: { defaultVehicle: true },
    });

    if (user?.defaultVehicle) {
      const defaultVehicle = await this.prisma.vehicle.findFirst({
        where: { id: user.defaultVehicle },
        select: { id: true, brandName: true, disabled: true, name: true, fuelType: true, tankCapacity: true },
      });

      if (defaultVehicle) {
        return {
          success: true,
          data: {
            ...defaultVehicle,
          },
        };
      }
    } else {
      return { success: true };
    }

    throw new HttpException('Error on default vehicle!', HttpStatus.INTERNAL_SERVER_ERROR);
  }

  async defaultUpdate(payload: ById, userId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.user.update({
      where: { id: userId },
      data: { defaultVehicle: payload.id },
      select: { id: true },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }
}
