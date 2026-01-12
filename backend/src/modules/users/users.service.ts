import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import type {
  LoginDto,
  LoginCheckDto,
  LoginResponseDto,
  UserDefaultRequestDto,
  UserResponseDto,
  UserWithCodeDto,
  UserPayloadDto,
} from '@shared/dist';
import { PrismaService } from '../_orm/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  // private async userDefaultVehicle(userId: string, defaultVehicleId: string): Promise<UserVehiclesResponse> {
  //   let result: UserVehiclesResponse;

  //   const userVehicles = await this.prisma.vehicle.findMany({
  //     where: { userId: userId },
  //     select: {
  //       id: true,
  //       name: true,
  //       brandName: true,
  //       disabled: true,
  //       fuelType: true,
  //       tankCapacity: true,
  //     },
  //   });

  //   if (defaultVehicleId) {
  //     const vehicleInfo = await this.prisma.vehicle.findFirst({
  //       where: { id: defaultVehicleId },
  //       select: {
  //         id: true,
  //         name: true,
  //         brandName: true,
  //         disabled: true,
  //         tankCapacity: true,
  //         fuelType: true,
  //       },
  //     });
  //     if (vehicleInfo) {
  //       result = {
  //         defaultVehicle: vehicleInfo,
  //         vehicles: userVehicles,
  //       };
  //     } else if (userVehicles && userVehicles?.length > 0) {
  //       const firstVehicle = userVehicles[0];
  //       if (firstVehicle) {
  //         result = {
  //           defaultVehicle: firstVehicle,
  //           vehicles: userVehicles,
  //         };
  //       }
  //     }
  //   }

  //   return result!;
  // }

  async view(userEmail: string): Promise<UserResponseDto> {
    const user = await this.checkUser(userEmail);

    return {
      displayName: user.displayName!,
      firstName: user.firstName!,
      lastName: user.lastName!,
      email: user.email,
      mobile: user.mobile!,
      createdAt: user.createdAt,
      defaultLanguage: user.defaultLanguage!,
      defaultTheme: user.defaultTheme!,
      defaultVehicle: user.defaultVehicle!,
    };
  }

  async updateEmailCode(user: UserWithCodeDto): Promise<LoginResponseDto> {
    return await this.prisma.user.update({
      where: { email: user.email },
      data: { emailActivationToken: user.codeHashed },
      select: { email: true },
    });
  }

  async create(user: LoginDto): Promise<LoginResponseDto> {
    const userEmailExist = await this.findByEmail(user.email);

    if (userEmailExist) {
      throw new HttpException('message.emailConflict', HttpStatus.CONFLICT);
    }

    const result = await this.prisma.user.create({
      data: { email: user.email.toLowerCase(), defaultLanguage: 'fa-formal' },
      select: {
        id: true,
        email: true,
        emailActivationToken: false,
      },
    });

    return result;
  }

  async update(payload: UserPayloadDto, userEmail: string): Promise<HttpStatus> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
    });
    if (user) {
      await this.prisma.user.update({
        where: {
          email: userEmail,
        },
        data: {
          ...payload,
        },
        select: { email: true },
      });

      return HttpStatus.OK;
    } else {
      return HttpStatus.UNAUTHORIZED;
    }
  }

  async updateEmailConfirmed(userEmail: string): Promise<HttpStatus> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      select: { emailConfirmed: true },
    });
    if (user && !user.emailConfirmed) {
      await this.prisma.user.update({
        where: {
          email: userEmail,
        },
        data: {
          emailConfirmed: true,
        },
        select: { emailConfirmed: true },
      });
      return HttpStatus.OK;
    } else if (user?.emailConfirmed) {
      return HttpStatus.OK;
    } else {
      return HttpStatus.OK;
    }
  }

  async viewByEmail(userEmail: string): Promise<LoginCheckDto | null> {
    const user = await this.prisma.user.findFirst({
      where: { email: userEmail },
      select: {
        email: true,
        emailConfirmed: true,
        mobileConfirmed: true,
        disabled: true,
        emailActivationToken: true,
        defaultLanguage: true,
      },
    });
    return user;
  }

  async findByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }

  async updateDefaults(payload: UserDefaultRequestDto, userEmail: string): Promise<HttpStatus> {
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
