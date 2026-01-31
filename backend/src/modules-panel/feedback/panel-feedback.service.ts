import { PrismaService } from '@modules/_orm/prisma.service';
import { NotificationService } from '@modules/notification/notification.service';
import { Injectable } from '@nestjs/common';
import type { PanelFeedbackCountDto, PanelFeedbackDto, PanelFeedbackUpdateDto } from '@shared/dist';

@Injectable()
export class PanelFeedbackService {
  constructor(
    private prisma: PrismaService,
    private notifyService: NotificationService
  ) {}

  async list(): Promise<PanelFeedbackDto[] | null> {
    const feedbacks = await this.prisma.feedback.findMany({
      select: {
        id: true,
        feedback: true,
        response: true,
        status: true,
        updatedAt: true,
        createdAt: true,
        user: {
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
        },
      },
      orderBy: { status: 'asc' },
    });

    return feedbacks;
  }

  async view(id: string): Promise<PanelFeedbackDto | null> {
    const feedback = await this.prisma.feedback.findFirst({
      where: { id: id },
      select: {
        id: true,
        feedback: true,
        response: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        user: {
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
        },
      },
    });

    // mark as read
    if (feedback?.status == 'Sent') {
      await this.prisma.feedback.update({ where: { id }, data: { status: 'Read' } });
    }

    return feedback;
  }

  async count(): Promise<PanelFeedbackCountDto> {
    const feedbacks = await this.prisma.feedback.findMany();
    const total = feedbacks.length;
    const sent = feedbacks.filter(i => i.status == 'Sent').length;
    const read = feedbacks.filter(i => i.status == 'Read').length;
    const responded = feedbacks.filter(i => i.status == 'Responded').length;
    const closed = feedbacks.filter(i => i.status == 'Closed').length;

    return {
      total,
      sent,
      read,
      responded,
      closed,
    };
  }

  async answer(payload: PanelFeedbackUpdateDto): Promise<boolean> {
    const feedback = await this.prisma.feedback.findFirst({ where: { id: payload.id } });
    const user = await this.prisma.user.findFirst({ where: { id: feedback?.userId } });
    const item = await this.prisma.feedback.update({
      where: { id: payload.id },
      data: { response: payload.answer, status: 'Responded' },
    });

    // send notify to user
    this.notifyService.sendNotificationToUser(
      user?.id!,
      user?.defaultLanguage == 'en' ? 'Your feedback has been responded' : 'به بازخورد شما پاسخ داده شده است',
      user?.defaultLanguage == 'en'
        ? 'To see the response to the feedback section, please visit it.'
        : 'برای دیدن پاسخ به بخش بازخوردها مراجعه کنید'
    );
    return item ? true : false;
  }
}
