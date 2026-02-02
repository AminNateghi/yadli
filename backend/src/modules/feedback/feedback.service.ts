import { PrismaService } from '../_orm/prisma.service';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import type { BaseResponse, FeedbackCreateDto, FeedbackDto } from '@shared/dist';

@Injectable()
export class FeedbackService {
  constructor(private prisma: PrismaService) {}

  async list(userId: string): Promise<BaseResponse<FeedbackDto[]>> {
    const feedbacks = await this.prisma.feedback.findMany({
      where: { userId: userId },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const result: FeedbackDto[] = feedbacks.map(i => ({
      id: i.id,
      feedback: i.feedback,
      status: i.status,
      response: i.response!,
      createdAt: i.createdAt,
      updatedAt: i.updatedAt,
    }));

    return { success: true, data: result };
  }

  async create(payload: FeedbackCreateDto, userId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.feedback.create({
      data: {
        feedback: payload.feedback,
        response: '',
        status: 'Sent',
        userId: userId,
      },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async markAsRead(feedbackId: string): Promise<BaseResponse<null>> {
    const result = await this.prisma.feedback.update({
      where: { id: feedbackId },
      data: { status: 'Closed' },
      select: { id: true },
    });

    if (!result) throw new HttpException('Error on mark as read!', HttpStatus.BAD_REQUEST);

    return { success: true };
  }

  async shouldFeedback(userId: string): Promise<boolean> {
    const feedbacks = await this.prisma.feedback.findMany({
      where: { userId },
    });

    let result = false;
    feedbacks.forEach(item => {
      if (item.status == 'Responded') result = true;
    });

    return result;
  }
}
