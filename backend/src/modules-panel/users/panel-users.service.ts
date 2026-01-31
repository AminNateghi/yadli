import dayjs from 'dayjs';
import { PrismaService } from '@modules/_orm/prisma.service';
import { NotificationService } from '@modules/notification/notification.service';
import { Injectable, Logger } from '@nestjs/common';
import type { PanelUserCountDto, PanelUserDto, PanelUserNotificationDto } from '@shared/dist';

@Injectable()
export class PanelUsersService {
  private readonly logger = new Logger(PanelUsersService.name);

  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService
  ) {}

  async count(): Promise<PanelUserCountDto> {
    const users = await this.prisma.user.findMany();
    const total = users.length;
    const disabled = users.filter(i => i.disabled).length;
    const fiveMinutesAgo = dayjs().add(-10, 'minutes');
    const online = users.filter(i => i.updatedAt >= fiveMinutesAgo.toDate()).length;

    return {
      total,
      disabled,
      online,
    };
  }

  async list(): Promise<PanelUserDto[] | null> {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        displayName: true,
        email: true,
        emailConfirmed: true,
        mobile: true,
        mobileConfirmed: true,
        disabled: true,
        vehicles: true,
        defaultLanguage: true,
        defaultTheme: true,
        defaultVehicle: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return users;
  }

  async view(id: string): Promise<PanelUserDto | null> {
    const user = await this.prisma.user.findFirst({
      where: { id: id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        displayName: true,
        email: true,
        emailConfirmed: true,
        mobile: true,
        mobileConfirmed: true,
        disabled: true,
        vehicles: true,
        defaultLanguage: true,
        defaultTheme: true,
        defaultVehicle: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  }

  async notification(payload: PanelUserNotificationDto): Promise<boolean> {
    if (payload.userId) {
      // on user
      const user = await this.prisma.user.findFirst({ where: { id: payload.userId } });
      if (user) {
        await this.sendEmailToUser(user.id, user.defaultLanguage!, payload);
        this.logger.log('Notification sent to single user');

        return true;
      }
      return false;
    }

    const whereClause: any = {};

    if (!payload.sendToDisabledUser) whereClause.disabled = false;
    if (!payload.sendToNotConfirmedUserEmail) whereClause.emailConfirmed = true;

    let processedCount = 0;
    let cursorId: string | undefined;

    const batchSize = 50; // How many emails to send at once
    const delayMs = 2000; // Wait 2 second between batches

    while (true) {
      const users = await this.prisma.user.findMany({
        where: whereClause,
        take: batchSize,
        skip: cursorId ? 1 : 0,
        cursor: cursorId ? { id: cursorId } : undefined,
        orderBy: { createdAt: 'asc' },
      });

      if (users.length === 0) break;

      await Promise.all(users.map(user => this.sendEmailToUser(user.id, user.defaultLanguage!, payload)));

      processedCount += users.length;
      cursorId = users[users.length - 1].id;

      this.logger.log(`Sent batch of ${users.length}. Total: ${processedCount}`);

      if (users.length === batchSize) await this.sleep(delayMs);
    }

    return true;
  }

  private async sendEmailToUser(userId: string, defaultLanguage: string, payload: PanelUserNotificationDto) {
    try {
      const isEn = defaultLanguage === 'en';
      const title = isEn ? payload.titleEn : payload.titleFa;
      const content = isEn ? payload.contentEn : payload.contentFa;

      await this.notificationService.sendNotificationToUser(userId, title, content);
      const mode = process.env.NODE_ENV;
      if (mode == 'production')
        await this.notificationService.sendEmailFromAdmin(userId, title, content, defaultLanguage!);
    } catch (error) {
      // Catch individual errors so one bad email doesn't stop the whole loop
      this.logger.error(`Failed to send to user ${userId}`, error);
    }
  }

  /**
   * Utility to pause execution
   */
  private sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
