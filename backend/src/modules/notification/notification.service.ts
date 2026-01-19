import { MailerService } from '@nestjs-modules/mailer';
import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseResponse, ById, NotificationDto } from '@shared/dist';
import { Environment } from '../../environments/environment.interface';
import { PrismaService } from './../_orm/prisma.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailerService: MailerService,
    private configService: ConfigService<Environment>
  ) {}

  async notifyUser(userId: string, title: string, message: string) {
    // Create In-App Notification
    await this.prisma.notification.create({
      data: {
        userId: userId,
        title,
        message,
        type: 'Reminder',
      },
    });
  }

  async list(userId: string): Promise<BaseResponse<NotificationDto[]>> {
    const result = await this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    return {
      success: true,
      data: result.map(item => ({
        id: item.id,
        isRead: item.isRead,
        message: item.message,
        title: item.title,
        type: item.type!,
        dateTime: item.updatedAt.toISOString(),
      })),
    };
  }

  async shouldNotify(userId: string): Promise<boolean> {
    const notifications = await this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    let result = false;
    notifications.forEach(item => {
      if (!item.isRead) result = true;
    });

    return result;
  }

  async markAsRead(notificationId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true },
      select: { id: true, isRead: true, title: true },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.notification.delete({ where: { id: payload.id } });

    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async sendEmailToken(to: string, code: number, defaultLanguage: string): Promise<boolean> {
    try {
      const from = this.configService.get('mailerAuthUser');

      await this.mailerService.sendMail({
        to: to,
        from: `Yad.li <${from}>`,
        subject: defaultLanguage == 'en' ? 'Token Code' : 'کد ورود',
        template: `login-by-code_${defaultLanguage}`,
        context: {
          code: code,
        },
      });
      return true;
    } catch (error) {
      Logger.error('NotificationService.sendEmailToken', error);
      return false;
    }
  }

  async sendEmailNotification(to: string, title: string, defaultLanguage: string): Promise<boolean> {
    try {
      const from = this.configService.get('mailerAuthUser');

      await this.mailerService.sendMail({
        to: to,
        from: `Yad.li <${from}>`,
        subject: defaultLanguage == 'en' ? 'Notification' : 'یادآوری',
        template: `notification_${defaultLanguage}`,
        context: {
          title: title,
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }
}
