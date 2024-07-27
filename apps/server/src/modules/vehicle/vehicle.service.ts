import { Injectable } from '@nestjs/common';
import { IResponseBase, IResponseBaseWithData, IResponseUserVehicles, IVehicle } from '@yadli/domain';
import { PrismaService } from '@yadli/prisma';

@Injectable()
export class VehicleService {
  constructor(private prisma: PrismaService) {}

  async userVehicles(userEmail: string): Promise<IResponseBaseWithData<IResponseUserVehicles[]>> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    const result = await this.prisma.vehicle.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        name: true,
        brandName: true,
      },
    });
    return { success: true, data: result };
  }

  // findById(id: string): Promise<IVehicle> {
  //   throw new Error('Method not implemented.');
  // }

  // findOne(options: object): Promise<IVehicle> {
  //   throw new Error('Method not implemented.');
  // }

  async create(model: IVehicle, userEmail: string): Promise<IResponseBase> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    const result = await this.prisma.vehicle.create({
      data: {
        ...model,
        user: {
          connect: {
            id: user.id,
          },
        },
      },

      select: { id: true },
    });

    return { success: Boolean(result.id) };
  }

  // update(newValue: IVehicle): Promise<ResponseBase> {
  //   throw new Error('Method not implemented.');
  // }

  // delete(id: string): Promise<ResponseBase> {
  //   throw new Error('Method not implemented.');
  // }
}
