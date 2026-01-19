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
import { NotificationService } from '@modules/notification/notification.service';
import { ReminderService } from '@modules/reminder/reminder.service';
import { FeedbackService } from '@modules/feedback/feedback.service';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private notifyService: NotificationService,
    private reminderService: ReminderService,
    private feedbackService: FeedbackService
  ) {}

  private async checkUser(userEmail: string) {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    if (!user) throw new UnauthorizedException('Access denied!');
    return user;
  }

  async view(userEmail: string): Promise<UserResponseDto> {
    const user = await this.checkUser(userEmail);

    const shouldNotification = await this.notifyService.shouldNotify(user.id);
    const shouldReminder = await this.reminderService.shouldReminder(user.defaultVehicle!);
    const shouldFeedback = await this.feedbackService.shouldFeedback(user.id);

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
      shouldNotification,
      shouldReminder,
      shouldFeedback,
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
