import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma';
import { IResponseBase, IUser, IUserCreate } from '@yadli/domain';

@Injectable()
export class UsersService {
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
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt);
    const result = await prisma.user.create({
      data: {
        email: user.email,
        name: user.name,
        password: hashedPassword,
      },
      select: {
        id: true,
      },
    });

    return { success: Boolean(result.id) };
  }

  async findOne(user: IUser): Promise<IUser> {
    return await prisma.user.findFirst({
      where: {
        OR: [
          { name: user.name },
          { email: user.email },
          { mobile: user.mobile },
        ],
      },
    });
  }

  async findByEmail(email: string): Promise<IUser> {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  async findByEmailPassword(email: string, password: string): Promise<boolean> {
    const user = await prisma.user.findFirst({
      where: { email, password },
    });
    if (!user) return false;
    return await bcrypt.compare(password, user.password);
  }

  async delete(id: string): Promise<string> {
    return '👍';
  }
}
