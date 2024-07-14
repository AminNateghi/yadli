import { Injectable } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';

@Injectable()
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async findUserVehicles(userId: string) {
    const result = this.prisma.vehicle.findMany({
      where: { userId: userId },
    });
    return result;
  }

  // findById(id: string): Promise<IVehicle> {
  //   throw new Error('Method not implemented.');
  // }

  // findOne(options: object): Promise<IVehicle> {
  //   throw new Error('Method not implemented.');
  // }

  // async create(model: IVehicle): Promise<ResponseBase> {
  //   const mappedModel = this.mapper.mapToCreateEntity(model);
  //   try {
  //     await this.vehicleRepo.save(mappedModel);
  //     const response: ResponseBase = { success: true };
  //     return response;
  //   } catch (error) {
  //     throw new Error(error);
  //   }
  // }

  // update(newValue: IVehicle): Promise<ResponseBase> {
  //   throw new Error('Method not implemented.');
  // }

  // delete(id: string): Promise<ResponseBase> {
  //   throw new Error('Method not implemented.');
  // }
}
