import * as bcrypt from 'bcrypt';
import { Injectable, Post } from '@nestjs/common';
import { CreateUserDto } from '../auth/dto/create-user.dto';
import { prisma } from '../../prisma/prisma';
import { IResponseBase } from '@yadli/domain';

@Injectable()
export class UsersService {
  async findByEmailPassword(email: string, password: string): Promise<boolean> {
    const user = await prisma.user.findFirst({
      where: { email, password },
    });
    if (!user) return false;
    return await bcrypt.compare(password, user.password);
  }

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

  @Post()
  async create(user: CreateUserDto): Promise<IResponseBase> {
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

  @Post()
  async delete(id: string): Promise<string> {
    return '👍';
  }
}
