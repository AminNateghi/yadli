import { PrismaService } from '@modules/_orm/prisma.service';
import { Injectable } from '@nestjs/common';
import type { PanelUserDto } from '@shared/dist';

@Injectable()
export class PanelUsersService {
  constructor(private prisma: PrismaService) {}

  async count(): Promise<number> {
    return await this.prisma.user.count();
  }

  async list(): Promise<PanelUserDto[] | null> {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        displayName: true,
        email: true,
        emailConfirmed: true,
        mobile: true,
        mobileConfirmed: true,
        disabled: true,
        vehicles: true,
        defaultLanguage: true,
        defaultTheme: true,
        defaultVehicle: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return users;
  }

  async view(id: string): Promise<PanelUserDto | null> {
    const user = await this.prisma.user.findFirst({
      where: { id: id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        displayName: true,
        email: true,
        emailConfirmed: true,
        mobile: true,
        mobileConfirmed: true,
        disabled: true,
        vehicles: true,
        defaultLanguage: true,
        defaultTheme: true,
        defaultVehicle: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  }
}
