import { MailerService } from '@nestjs-modules/mailer';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseResponse, ById, NotificationDto } from '@shared/dist';
import { Environment } from '../../environments/environment.interface';
import { PrismaService } from './../_orm/prisma.service';

type EmailTemplate = 'notification' | 'login-by-code';

@Injectable()
export class NotificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailerService: MailerService,
    private configService: ConfigService<Environment>
  ) {}

  async sendNotificationToUser(userId: string, title: string, message: string) {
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

  async markAllAsRead(userId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.notification.updateMany({
      where: { isRead: false, userId },
      data: { isRead: true },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.notification.delete({ where: { id: payload.id } });

    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async deleteAll(userId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.notification.deleteMany({ where: { isRead: true, userId } });

    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  private async sendEmail(
    to: string,
    title: string,
    content: string,
    defaultLanguage: string,
    template: EmailTemplate
  ): Promise<boolean> {
    try {
      const from = this.configService.get('mailerAuthUser');

      await this.mailerService.sendMail({
        to: to,
        from: `Yad.li <${from}>`,
        subject: title,
        template: `${template}_${defaultLanguage}`,
        context: {
          content: content,
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }

  async sendEmailToken(to: string, code: number, defaultLanguage: string): Promise<boolean> {
    const title = defaultLanguage == 'en' ? 'Token Code' : 'کد ورود';
    return this.sendEmail(to, title, code.toString(), defaultLanguage, 'login-by-code');
  }

  async sendEmailNotification(to: string, content: string, defaultLanguage: string): Promise<boolean> {
    const title = defaultLanguage == 'en' ? 'Reminder' : 'یادآوری';
    return this.sendEmail(to, title, content, defaultLanguage, 'notification');
  }

  async sendEmailFromAdmin(to: string, title: string, content: string, defaultLanguage: string): Promise<boolean> {
    return this.sendEmail(to, title, content, defaultLanguage, 'notification');
  }
}
