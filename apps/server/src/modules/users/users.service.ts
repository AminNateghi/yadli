import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@yadli/prisma';
import {
  IChangePassword,
  ILoginCheck,
  IRequestUserDefault,
  IResponseBase,
  IResponseUser,
  IResponseUserVehicles,
  IUser,
  IUserCreate,
} from '@yadli/domain';
import { HashingService } from '../auth/jwt/hashing.service';
import { ConfigService } from '@nestjs/config';
import { Environment } from '../../environments/environment.interface';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private readonly hashingService: HashingService,
    private configService: ConfigService<Environment>,
    private notificationService: NotificationService
  ) {}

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
      mobile: user.mobile,
      createdAt: user.createdAt,
      defaultLanguage: user.defaultLanguage!,
      defaultTheme: user.defaultTheme!,
      defaultVehicle: vehicle,
    };
  }

  async create(user: IUserCreate): Promise<HttpStatus> {
    const userEmailExist = await this.findByEmail(user.email);
    // const userMobileExist = await this.findByMobile(user.mobile);

    if (userEmailExist) {
      throw new HttpException('message.emailConflict', HttpStatus.CONFLICT);
    }
    // if (userMobileExist) {
    //   throw new HttpException('message.mobileConflict', HttpStatus.CONFLICT);
    // }

    const result = await this.prisma.user.create({
      data: { ...user },
      select: {
        id: true,
        firstName: true,
        emailActivationToken: true,
      },
    });

    // Construct activation link
    const host = this.configService.get('host');
    const from = this.configService.get('mailerAuthUser');
    const activationLink = `${host}/activate-email?token=${result.emailActivationToken}`;

    this.notificationService.sendEmail({
      to: user.email,
      from: from,
      subject: 'فعالسازی ایمیل',
      template: 'activation-email',
      language: 'fa-formal',
      context: {
        firstName: result.firstName,
        activationLink,
      },
    });
    return result.id ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR;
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

  async viewWithPassword(userEmail: string): Promise<ILoginCheck> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      select: { password: true, email: true, emailConfirmed: true, mobileConfirmed: true, disabled: true },
    });

    return user!;
  }

  async changePassword(payload: IChangePassword, userEmail: string): Promise<IResponseBase> {
    const user = await this.viewWithPassword(userEmail);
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

    return { success: false };
  }

  // async findOne(user: IUser): Promise<IUser> {
  //   const userFind = await this.prisma.user.findFirst({
  //     where: {
  //       OR: [
  //         { displayName: user.displayName },
  //         { firstName: user.firstName },
  //         { lastName: user.lastName },
  //         { email: user.email },
  //         { mobile: user.mobile },
  //       ],
  //     },
  //   });
  //   return userFind!
  // }

  // async findByMobile(mobile: string): Promise<ILogin> {
  //   return await this.prisma.user.findUnique({
  //     where: { mobile: mobile },
  //   });
  // }

  async findByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByEmailActivationToken(token: string) {
    return await this.prisma.user.findFirst({
      where: { emailActivationToken: token },
    });
  }

  async delete(): Promise<string> {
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
