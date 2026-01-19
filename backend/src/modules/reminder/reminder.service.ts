import dayjs from 'dayjs';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import {
  BaseResponse,
  type ById,
  ReminderCreateDto,
  ReminderListDto,
  ReminderUpdateDto,
  ReminderDto,
  ReminderCompleteDto,
} from '@shared/dist';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationService } from './../notification/notification.service';
import { ExpenseType, ServiceType } from '@prisma/client';

@Injectable()
export class ReminderService {
  constructor(private readonly prisma: PrismaService, private notifyService: NotificationService) {}

  // --- Helper Methods ---

  private async lastTransaction(defaultVehicleId: string): Promise<{ odometer: number; dateTime: Date }> {
    const result = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true, dateTime: true },
    });
    return { odometer: result._max.odometer ?? 0, dateTime: result._max.dateTime ?? new Date() };
  }

  private calculateStatus(reminder: ReminderDto, currentKm: number): ReminderListDto {
    const now = new Date();
    let dueKm = 0;
    let dueDate = null;
    let totalKmSpan = 0;

    if (reminder.type === 'OneTime') {
      dueKm = reminder.targetKm || 0;
      dueDate = reminder.targetDate ? new Date(reminder.targetDate) : null;
      totalKmSpan = dueKm;
    } else {
      // REPEATING
      dueKm = (reminder.lastServiceKm ?? 0) + (reminder.intervalKm ?? 0);
      if (reminder.lastServiceDate && reminder.intervalDays) {
        dueDate = new Date(reminder.lastServiceDate);
        dueDate.setDate(dueDate.getDate() + reminder.intervalDays);
      }
      totalKmSpan = reminder.intervalKm || 0;
    }

    const kmRemaining = dueKm - currentKm;
    const daysRemaining = dueDate ? Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 3600 * 24)) : null;

    // Calculate Percentages for Progress Bars
    let kmProgress = 0;
    if (totalKmSpan > 0 && kmRemaining < totalKmSpan) {
      kmProgress = Math.min(100, Math.max(0, ((totalKmSpan - kmRemaining) / totalKmSpan) * 100));
    }
    if (kmRemaining < 0) kmProgress = 100;

    // --- FIX START ---
    // check if we are actually tracking KM (totalKmSpan > 0)
    // check if we are actually tracking Date (dueDate !== null)

    const isKmOverdue = totalKmSpan > 0 && kmRemaining < 0;
    const isDateOverdue = daysRemaining !== null && daysRemaining < 0;

    const shouldNotify = isKmOverdue || isDateOverdue;
    // --- FIX END ---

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
          targetDate: r.targetDate?.toISOString()! ?? null,
          targetKm: r.targetKm ?? 0,
          lastServiceDate: r.lastServiceDate?.toISOString()! ?? null,
          lastServiceKm: r.lastServiceKm ?? 0,
          intervalDays: r.intervalDays ?? 0,
          intervalKm: r.intervalKm ?? 0,
          note: r.note! ?? null,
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
    const { id, ...data } = payload as any;
    const result = await this.prisma.reminder.update({
      where: { id },
      data,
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

  async shouldReminder(defaultVehicleId: string): Promise<boolean> {
    const reminders = await this.list(defaultVehicleId);

    let result = false;
    reminders.data?.forEach(item => {
      if (item.status.shouldNotify) result = true;
    });

    return result;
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
        vehicleId: result.vehicleId! ?? null,
        targetDate: result.targetDate?.toISOString()! ?? null,
        targetKm: result.targetKm ?? 0,
        lastServiceDate: result.lastServiceDate?.toISOString()! ?? null,
        lastServiceKm: result.lastServiceKm ?? 0,
        intervalKm: result.intervalKm ?? 0,
        intervalDays: result.intervalDays ?? 0,
        note: result.note! ?? null,
      },
    };
  }

  @OnEvent('reminder.check')
  async checkNeedNotify(defaultVehicleId: string) {
    const currentUser = await this.prisma.user.findFirst({ where: { defaultVehicle: defaultVehicleId } });

    if (!currentUser) return { success: false, data: [] };

    const reminders = await this.prisma.reminder.findMany({ where: { vehicleId: defaultVehicleId } });
    reminders?.forEach(async reminder => {
      if (!reminder.notificationSent) {
        await this.prisma.reminder.update({
          where: { id: reminder.id },
          data: { notificationSent: true },
        });
        this.notifyService.notifyUser(currentUser?.id!, reminder.title, reminder.note ?? reminder.title);
        this.notifyService.sendEmailNotification(currentUser?.email!, reminder.title, currentUser?.defaultLanguage!);
      }
    });

    return { success: true };
  }

  async complete(
    userEmail: string,
    payload: ReminderCompleteDto,
    defaultVehicleId: string
  ): Promise<BaseResponse<ById>> {
    const user = await this.prisma.user.findFirst({ where: { email: userEmail } });
    const reminder = await this.prisma.reminder.findUnique({
      where: { id: payload.reminderId },
    });

    if (!reminder) {
      throw new HttpException('Reminder Not Found!', HttpStatus.NOT_FOUND);
    }

    await this.prisma.reminder.update({ where: { id: payload.reminderId }, data: { notificationSent: false } });

    let historyRecord;

    const baseNote =
      payload.note ||
      (user?.defaultLanguage == 'en' ? 'Reminder autocomplete: ' : 'تکمیل خودکار یادآور: ') + reminder.title;

    // added history by reminder type
    if (reminder.serviceType) {
      historyRecord = await this.prisma.historyVehicle.create({
        data: {
          historyType: reminder.historyType,
          odometer: payload.odometer,
          price: payload.price,
          note: baseNote,
          dateTime: new Date(payload.date),
          service: { create: { type: reminder.serviceType } },
          vehicle: { connect: { id: defaultVehicleId } },
        },
      });

      await this.updateRemindersTriggered(
        reminder.vehicleId ?? defaultVehicleId,
        reminder.serviceType,
        null,
        payload.date,
        payload.odometer
      );
    } else if (reminder.expenseType) {
      historyRecord = await this.prisma.historyVehicle.create({
        data: {
          historyType: reminder.historyType,
          odometer: payload.odometer,
          price: payload.price,
          note: baseNote,
          dateTime: new Date(payload.date),
          expense: { create: { type: reminder.expenseType } },
          vehicle: { connect: { id: defaultVehicleId } },
        },
      });

      await this.updateRemindersTriggered(
        reminder.vehicleId ?? defaultVehicleId,
        null,
        reminder.expenseType,
        payload.date,
        payload.odometer
      );
    } else {
      historyRecord = await this.prisma.historyVehicle.create({
        data: {
          historyType: reminder.historyType,
          odometer: payload.odometer,
          price: payload.price,
          note: baseNote,
          dateTime: new Date(payload.date),
          vehicle: { connect: { id: defaultVehicleId } },
        },
      });

      await this.manualResetReminder(reminder.id, payload.date, payload.odometer);
    }

    return { success: true, data: { id: historyRecord.id } };
  }

  private async updateRemindersTriggered(
    vehicleId: string,
    serviceType: ServiceType | null,
    expenseType: ExpenseType | null,
    eventDate: string,
    eventOdometer: number
  ) {
    const where: any = { vehicleId, disabled: false };
    if (serviceType) where.serviceType = serviceType;
    else if (expenseType) where.expenseType = expenseType;
    else return;

    const reminders = await this.prisma.reminder.findMany({ where });

    for (const reminder of reminders) {
      const updateData: any = {};

      if (reminder.type === 'Repeating') {
        updateData.lastServiceDate = dayjs(eventDate);
        updateData.lastServiceKm = eventOdometer;
      }

      await this.prisma.reminder.update({ where: { id: reminder.id }, data: updateData });
    }
  }

  private async manualResetReminder(id: string, date: string, odometer: number) {
    const reminder = await this.prisma.reminder.findUnique({ where: { id } });
    if (!reminder) return;

    const updateData: any = {};

    if (reminder.type === 'Repeating') {
      updateData.lastServiceDate = dayjs(date);
      updateData.lastServiceKm = odometer;
    }

    await this.prisma.reminder.update({ where: { id }, data: { ...updateData } });
  }
}
