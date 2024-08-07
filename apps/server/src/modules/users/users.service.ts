import { Injectable } from '@nestjs/common';
import { ILogin, IResponseBase, IResponseBaseWithData, IUser, IUserCreate } from '@yadli/domain';
import { PrismaService } from '@yadli/prisma';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async info(userEmail: string): Promise<IResponseBaseWithData<IUser>> {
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
