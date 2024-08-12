import { Injectable } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IChangePassword,
  ILogin,
  IResponseBase,
  IResponseBaseWithData,
  IResponseUser,
  IUser,
  IUserCreate,
} from '@yadli/domain';
import { HashingService } from '../auth/jwt/hashing.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService, private readonly hashingService: HashingService) {}

  async info(userEmail: string): Promise<IResponseBaseWithData<IResponseUser>> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });

    if (user) {
      return {
        success: true,
        data: {
          displayName: user.displayName,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          mobile: user.mobile,
          createdAt: user.createdAt,
        },
      };
    } else {
      return {
        success: false,
        message: 'user not found!',
      };
    }
  }

  async create(user: IUserCreate): Promise<IResponseBase> {
    const result = await this.prisma.user.create({
      data: { ...user },
      select: {
        id: true,
      },
    });

    return { success: Boolean(result.id) };
  }

  async update(payload: IUser, userEmail: string): Promise<IResponseBase> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    if (user) {
      const result = await this.prisma.user.update({
        where: {
          email: payload.email,
        },
        data: {
          ...payload,
        },
        select: { email: true },
      });

      return { success: Boolean(result) };
    } else {
      return { success: false, message: 'current user not permission to update!' };
    }
  }

  async changePassword(payload: IChangePassword, userEmail: string): Promise<IResponseBase> {
    const user = await this.findByEmail(userEmail);
    if (!user) {
      return { success: false, message: '404' };
    }

    if (!payload.newPassword) {
      return { success: false, message: '400' };
    }

    const passwordIsValid = await this.hashingService.compare(payload.currentPassword, user.password);
    if (!passwordIsValid) {
      return { success: false, message: '401' };
    }

    if (user) {
      const hashNewPassword = await this.hashingService.hash(payload.newPassword);
      const result = await this.prisma.user.update({
        where: {
          email: user.email,
        },
        data: {
          password: hashNewPassword,
        },
        select: { email: true },
      });

      return { success: Boolean(result) };
    }
  }

  async findOne(user: IUser): Promise<IUser> {
    return await this.prisma.user.findFirst({
      where: {
        OR: [
          { displayName: user.displayName },
          { firstName: user.firstName },
          { lastName: user.lastName },
          { email: user.email },
          { mobile: user.mobile },
        ],
      },
    });
  }

  async findByEmail(email: string): Promise<ILogin> {
    return await this.prisma.user.findUnique({
      where: { email: email },
    });
  }

  async delete(id: string): Promise<string> {
    return '👍';
  }
}
