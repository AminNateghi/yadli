import { PrismaService } from '@modules/_orm/prisma.service';
import { Injectable } from '@nestjs/common';
import type { PanelFeedbackCountDto, PanelFeedbackDto } from '@shared/dist';

@Injectable()
export class PanelFeedbackService {
  constructor(private prisma: PrismaService) {}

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
}
