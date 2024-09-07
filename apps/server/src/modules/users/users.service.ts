import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IChangePassword,
  ILogin,
  IRequestUserDefault,
  IResponseBase,
  IResponseUser,
  IResponseUserVehicles,
  IUser,
  IUserCreate,
} from '@yadli/domain';
import { HashingService } from '../auth/jwt/hashing.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService, private readonly hashingService: HashingService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });

    if (!user) {
      throw new UnauthorizedException('access denied!');
    }

    return user;
  }

  async view(userEmail: string): Promise<IResponseUser> {
    const user = await this.checkUser(userEmail);

    let vehicle: IResponseUserVehicles;
    if (user.defaultVehicle) {
      vehicle = await this.prisma.vehicle.findFirst({
        where: { id: user.defaultVehicle },
        select: {
          id: true,
          name: true,
          brandName: true,
        },
      });
    } else {
      const userVehicles = await this.prisma.vehicle.findMany({
        where: { userId: user.id },
        select: {
          id: true,
          name: true,
          brandName: true,
        },
      });
      if (userVehicles?.length > 0) {
        vehicle = {
          id: userVehicles.at(0).id,
          name: userVehicles.at(0).name,
          brandName: userVehicles.at(0).brandName,
        };
      }
    }

    if (user) {
      return {
        displayName: user.displayName,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile,
        createdAt: user.createdAt,
        defaultLanguage: user.defaultLanguage,
        defaultTheme: user.defaultTheme,
        defaultVehicle: vehicle,
      };
    }

    throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
  }

  async create(user: IUserCreate): Promise<HttpStatus> {
    const userEmailExist = await this.findByEmail(user.email);
    const userMobileExist = await this.findByMobile(user.mobile);

    if (userEmailExist) {
      throw new HttpException('message.emailConflict', HttpStatus.CONFLICT);
    }
    if (userMobileExist) {
      throw new HttpException('message.mobileConflict', HttpStatus.CONFLICT);
    }

    const result = await this.prisma.user.create({
      data: { ...user },
      select: {
        id: true,
      },
    });

    return result.id ?  HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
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

  async findByMobile(mobile: string): Promise<ILogin> {
    return await this.prisma.user.findUnique({
      where: { mobile: mobile },
    });
  }

  async delete(id: string): Promise<string> {
    return '👍';
  }

  async updateDefaults(payload: IRequestUserDefault, userEmail: string): Promise<HttpStatus> {
    const user = await this.checkUser(userEmail);

    if (user) {
      await this.prisma.user.update({
        where: {
          email: userEmail,
        },
        data: {
          defaultLanguage: payload.language,
          defaultTheme: payload.theme,
          defaultVehicle: payload.vehicle,
        },
        select: { email: true },
      });

      return HttpStatus.OK;
    } else {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
