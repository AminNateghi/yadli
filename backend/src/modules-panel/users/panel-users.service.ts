import { PrismaService } from '@modules/_orm/prisma.service';
import { Injectable } from '@nestjs/common';
import type { PanelUserCountDto, PanelUserDto } from '@shared/dist';
import dayjs from 'dayjs';

@Injectable()
export class PanelUsersService {
  constructor(private prisma: PrismaService) {}

  async count(): Promise<PanelUserCountDto> {
    const total = await this.prisma.user.count();
    const disabled = (await this.prisma.user.findMany({ where: { disabled: true } })).length;

    const fiveMinutesAgo = dayjs().add(-10, 'minutes');
    const online = (await this.prisma.user.findMany({ where: { updatedAt: { gte: fiveMinutesAgo.toDate() } } })).length;

    return {
      total,
      disabled,
      online,
    };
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
