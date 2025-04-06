import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  ILogin,
  ILoginCheck,
  ILoginResponse,
  IRequestUserDefault,
  IResponseBase,
  IResponseUser,
  IResponseUserVehicles,
  IUser,
  IUserWithCode,
} from '@yadli/domain';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });

    if (!user) {
      throw new UnauthorizedException('access denied!');
    }

    return user;
  }

  private async userDefaultVehicle(userId: string, defaultVehicleId: string): Promise<IResponseUserVehicles> {
    let vehicle: IResponseUserVehicles;

    const userVehicles = await this.prisma.vehicle.findMany({
      where: { userId: userId },
      select: {
        id: true,
        name: true,
        brandName: true,
      },
    });

    if (defaultVehicleId) {
      const vehicleInfo = await this.prisma.vehicle.findFirst({
        where: { id: defaultVehicleId },
        select: {
          id: true,
          name: true,
          brandName: true,
        },
      });
      if (vehicleInfo) {
        vehicle = vehicleInfo;
      } else if (userVehicles && userVehicles?.length > 0) {
        const firstVehicle = userVehicles.at(0);
        if (firstVehicle) {
          vehicle = {
            id: firstVehicle.id,
            name: firstVehicle.name,
            brandName: firstVehicle.brandName,
          };
        }
      }
    }
    // else {
    // user not set default vehicle
    // if (userVehicles?.length > 0 && vehicle ) {
    //   await this.updateDefaults({ vehicle: vehicle.id }, userEmail);
    //   vehicle = {
    //     id: userVehicles.at(0).id,
    //     name: userVehicles.at(0).name,
    //     brandName: userVehicles.at(0).brandName,
    //   };
    // }
    // }

    return vehicle!;
  }

  async view(userEmail: string): Promise<IResponseUser> {
    const user = await this.checkUser(userEmail);
    const vehicle = await this.userDefaultVehicle(user.id, user.defaultVehicle!);

    return {
      displayName: user.displayName!,
      firstName: user.firstName!,
      lastName: user.lastName!,
      email: user.email,
      mobile: user.mobile!,
      createdAt: user.createdAt,
      defaultLanguage: user.defaultLanguage!,
      defaultTheme: user.defaultTheme!,
      defaultVehicle: vehicle,
    };
  }

  async updateEmailCode(user: IUserWithCode): Promise<ILoginResponse> {
    const userEmailExist = await this.findByEmail(user.email);

    if (userEmailExist) {
      throw new HttpException('message.emailConflict', HttpStatus.CONFLICT);
    }

    const result = await this.prisma.user.update({
      where: { email: user.email },
      data: { emailActivationToken: user.codeHashed },
      select: { email: true },
    });

    // // email login code
    // this.notificationService.sendEmail({
    //   to: user.email,
    //   subject: 'کد ورود',
    //   template: 'login-code-email',
    //   language: 'fa-formal',
    //   context: {
    //     code: user.code,
    //   },
    // });
    return result;
  }

  async create(user: ILogin): Promise<ILoginResponse> {
    const userEmailExist = await this.findByEmail(user.email);

    if (userEmailExist) {
      throw new HttpException('message.emailConflict', HttpStatus.CONFLICT);
    }

    const result = await this.prisma.user.create({
      data: { email: user.email },
      select: {
        id: true,
        email: true,
        emailActivationToken: true,
      },
    });

    // // Construct activation link
    // const host = this.configService.get('host');
    // const from = this.configService.get('mailerAuthUser');
    // const activationLink = `${host}/activate-email?token=${result.emailActivationToken}`;

    // this.notificationService.sendEmail({
    //   to: user.email,
    //   from: from,
    //   subject: 'فعالسازی ایمیل',
    //   template: 'activation-email',
    //   language: 'fa-formal',
    //   context: {
    //     firstName: result.firstName,
    //     activationLink,
    //   },
    // });
    return result;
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

  async updateEmailConfirmed(userEmail: string): Promise<IResponseBase> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      select: { emailConfirmed: true },
    });
    if (user && !user.emailConfirmed) {
      const result = await this.prisma.user.update({
        where: {
          email: userEmail,
        },
        data: {
          emailConfirmed: true,
        },
        select: { emailConfirmed: true },
      });
      return { success: Boolean(result) };
    } else if (user?.emailConfirmed) {
      return { success: true, message: 'email already confirmed!' };
    } else {
      return { success: false, message: 'email already confirmed!' };
    }
  }

  async viewByEmail(userEmail: string): Promise<ILoginCheck | null> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      select: {
        email: true,
        emailConfirmed: true,
        mobileConfirmed: true,
        disabled: true,
        emailActivationToken: true,
      },
    });
    return user;
  }

  async findByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
    });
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
