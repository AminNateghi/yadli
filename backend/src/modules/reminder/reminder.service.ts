import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import { BaseResponse, ById, ReminderCreateDto, ReminderListDto, ReminderUpdateDto, ReminderDto } from '@shared/dist';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationService } from './../notification/notification.service';

@Injectable()
export class ReminderService {
  constructor(private readonly prisma: PrismaService, private notifyService: NotificationService) {}

  // --- Helper Methods ---

  private async lastTransaction(defaultVehicleId: string): Promise<{ odometer: number; dateTime: Date }> {
    const result = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true, dateTime: true },
    });
    return { odometer: result._max.odometer ?? 0, dateTime: result._max.dateTime! };
  }

  private calculateStatus(reminder: ReminderDto, currentKm: number): ReminderListDto {
    const now = new Date();
    let dueKm = 0;
    let dueDate = null;
    let totalKmSpan = 0;

    if (reminder.type === 'OneTime') {
      dueKm = reminder.targetKm || 0;
      dueDate = reminder.targetDate ? new Date(reminder.targetDate) : null;
      // Note: Progress for one-time is harder to calculate without a "start date",
      // usually calculated from createdAt.
      totalKmSpan = dueKm;
    } else {
      // REPEATING
      dueKm = (reminder.lastServiceKm || 0) + (reminder.intervalKm || 0);
      if (reminder.lastServiceDate && reminder.intervalDays) {
        dueDate = new Date(reminder.lastServiceDate);
        dueDate.setDate(dueDate.getDate() + reminder.intervalDays);
      }
      totalKmSpan = reminder.intervalKm || 0;
    }

    const kmRemaining = dueKm - currentKm;
    const daysRemaining = dueDate ? Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 3600 * 24)) : null;

    // Calculate Percentages for Progress Bars
    // 100% means fully consumed (maintenance due), 0% means fresh.
    let kmProgress = 0;
    if (totalKmSpan > 0 && kmRemaining < totalKmSpan) {
      kmProgress = Math.min(100, Math.max(0, ((totalKmSpan - kmRemaining) / totalKmSpan) * 100));
    }

    // Check if notification is triggered
    const shouldNotify = kmRemaining <= 0 || (daysRemaining !== null && daysRemaining <= 0);

    return {
      ...reminder,
      status: {
        dueKm,
        dueDate,
        kmRemaining,
        daysRemaining,
        kmProgress: Math.round(kmProgress),
        shouldNotify,
      },
    };
  }

  async list(defaultVehicleId: string): Promise<BaseResponse<ReminderListDto[]>> {
    const reminders = await this.prisma.reminder.findMany({ where: { vehicleId: defaultVehicleId } });

    // Enhance reminders with calculated "Remaining" and "Progress" data
    const lastTransaction = await this.lastTransaction(defaultVehicleId);
    const result = reminders.map(r =>
      this.calculateStatus(
        {
          ...r,
          vehicleId: r.vehicleId || defaultVehicleId,
          targetDate: r.targetDate?.toISOString(),
          targetKm: r.targetKm!,
          lastServiceDate: r.lastServiceDate?.toISOString(),
          lastServiceKm: r.lastServiceKm!,
          intervalDays: r.intervalDays!,
          intervalKm: r.intervalKm!,
          note: r.note!,
        },
        lastTransaction.odometer
      )
    );

    return { success: true, data: result };
  }

  async create(payload: ReminderCreateDto, defaultVehicleId: string) {
    // 1. Destructure the DTO to safely omit the vehicleId property.
    const { vehicleId, ...reminderData } = payload;
    const lastTransaction = await this.lastTransaction(defaultVehicleId);

    // --- OneTime Reminder ---
    if (payload.type == 'OneTime') {
      const result = await this.prisma.reminder.create({
        data: {
          ...reminderData, // Spread the DTO without vehicleId
          vehicle: { connect: { id: defaultVehicleId } },
        },
      });
      if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);
      return { success: true, data: { id: result.id } };
    }

    // --- Repeating Reminder ---
    if (payload.type == 'Repeating') {
      const result = await this.prisma.reminder.create({
        data: {
          ...reminderData, // Spread the DTO without vehicleId
          lastServiceDate: lastTransaction.dateTime,
          lastServiceKm: lastTransaction.odometer,
          vehicle: { connect: { id: defaultVehicleId } },
        },
      });
      if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);
      return { success: true, data: { id: result.id } };
    }

    return { success: false, data: {} };
  }

  async update(payload: ReminderUpdateDto, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const result = await this.prisma.reminder.update({
      where: { id: payload.id },
      data: payload,
    });
    if (!result) throw new HttpException('Error on update!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.reminder.delete({
      where: { id: payload.id },
    });
    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);
    return { success: true };
  }

  async findById(payload: ById): Promise<BaseResponse<ReminderDto>> {
    const result = await this.prisma.reminder.findFirst({
      where: { id: payload.id },
    });

    if (!result) throw new HttpException('Fuel record not found', HttpStatus.NOT_FOUND);

    return {
      success: true,
      data: {
        id: result.id,
        title: result.title,
        type: result.type,
        historyType: result.historyType,
        expenseType: result.expenseType,
        serviceType: result.serviceType,
        vehicleId: result.vehicleId!,
        targetDate: result.targetDate?.toISOString(),
        targetKm: result.targetKm!,
        lastServiceDate: result.lastServiceDate?.toISOString(),
        lastServiceKm: result.lastServiceKm ?? 0,
        intervalKm: result.intervalKm ?? 0,
        intervalDays: result.intervalDays ?? 0,
        note: result.note!,
      },
    };
  }

  @OnEvent('reminder.check')
  async checkNeedNotify(defaultVehicleId: string): Promise<BaseResponse<ReminderListDto[]>> {
    const currentUser = await this.prisma.user.findFirst({ where: { defaultVehicle: defaultVehicleId } });

    if (!currentUser) return { success: false, data: [] };

    const reminderList = (await this.list(defaultVehicleId)).data;

    reminderList?.forEach(async item => {
      if (item.status.shouldNotify) {
        this.notifyService.notifyUser(currentUser?.id!, item.title, item.note || 'Reminder is due!');
        this.notifyService.sendEmailNotification(currentUser?.email!, item.title, currentUser?.defaultLanguage!);
      }
    });

    return { success: true, data: reminderList };
  }
}
