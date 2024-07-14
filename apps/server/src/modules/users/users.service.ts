import { Injectable } from '@nestjs/common';
import { ILogin, IResponseBase, IUser, IUserCreate, IUserInfo } from '@yadli/domain';
import { PrismaService } from '@yadli/prisma';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  // async userInfo(req: Request): Promise<ResponseBaseWithData<UserInfoDto>> {
  //   const result: ResponseBaseWithData<UserInfoDto> = {
  //     success: true,
  //     data: {
  //       name: user.name,
  //       email: user.email,
  //       mobile: user.mobile,
  //     },
  //   };
  //   return result;
  // }

  async create(user: IUserCreate): Promise<IResponseBase> {
    console.log({ user });

    const result = await this.prisma.user.create({
      data: { ...user },
      select: {
        id: true,
      },
    });

    return { success: Boolean(result.id) };
  }

  async findOne(user: IUser): Promise<IUser> {
    return await this.prisma.user.findFirst({
      where: {
        OR: [{ name: user.name }, { email: user.email }, { mobile: user.mobile }],
      },
    });
  }

  async findByEmail(email: string): Promise<ILogin> {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByEmailPassword(email: string, password: string): Promise<IUserInfo> {
    return await this.prisma.user.findFirst({
      where: { email, password },
    });
  }

  async delete(id: string): Promise<string> {
    return '👍';
  }
}
