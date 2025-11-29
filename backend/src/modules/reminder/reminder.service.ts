import dayjs from 'dayjs';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import { BaseResponse, ById, ReminderCreateDto, ReminderDto } from '@shared/dist';

@Injectable()
export class ReminderService {
  constructor(private prisma: PrismaService) {}

  async list(defaultVehicleId: string): Promise<BaseResponse<ReminderDto[]>> {
    const reminder = await this.prisma.reminder.findMany({
      where: { vehicleId: defaultVehicleId },
      orderBy: { createdAt: 'desc' },
    });

    if (!reminder) throw new HttpException('Error on list!', HttpStatus.BAD_REQUEST);

    const resultOdometer = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true },
    });
    const currentOdometer = resultOdometer._max.odometer ?? 0;

    const result = reminder.map(r => {
      const distanceRemaining = r.dueOdometer! - currentOdometer;
      const targetDate = dayjs(r.dueDate);
      const distanceDays = targetDate.diff(dayjs(), 'day');
      const percent = (100 - (distanceRemaining / r.intervalKm!) * 100).toFixed(1);

      const item: ReminderDto = {
        id: r.id,
        vehicleId: r.vehicleId,
        title: r.title,
        type: r.type,
        serviceType: r.serviceType,
        expenseType: r.expenseType,
        intervalKm: r.intervalKm,
        intervalDays: r.intervalDays,
        lastServiceDate: r.lastServiceDate,
        lastServiceOdometer: r.lastServiceOdometer,
        dueDate: r.dueDate,
        dueOdometer: r.dueOdometer,
        disabled: r.disabled,
        note: r.note,
        justOneTime: r.justOneTime,
        byDistance: r.byDistance,
        byTime: r.byTime,

        remainingPercent: Number(percent),
        remainingDistance: distanceRemaining,
        remainingDays: distanceDays,
      };

      return item;
    });
    return { success: true, data: result };
  }

  async create(dto: ReminderCreateDto, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    const { title, intervalKm, intervalDays, type, expenseType, serviceType, byDistance, byTime, justOneTime, note } =
      dto;

    const resultOdometer = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true },
    });
    const currentOdometer = resultOdometer._max.odometer ?? 0;

    let lastDate = new Date();
    if (dto.type == 'Service' && dto.serviceType) {
      const resultService = await this.prisma.historyVehicle.findFirst({
        where: {
          vehicleId: defaultVehicleId,
          historyType: dto.type,
          AND: { service: { type: dto.serviceType! } },
        },
      });
      lastDate = resultService?.dateTime!;
    }
    if (dto.type == 'Expense' && dto.expenseType) {
      const resultExpense = await this.prisma.historyVehicle.findFirst({
        where: {
          vehicleId: defaultVehicleId,
          historyType: dto.type,
          AND: { expense: { type: dto.expenseType! } },
        },
      });
      lastDate = resultExpense?.dateTime!;
    }

    // Calculate initial targets
    const dueDate = intervalDays ? dayjs(lastDate).add(intervalDays, 'day').toDate() : null;
    const dueOdometer = intervalKm ? currentOdometer + intervalKm : null;

    const result = await this.prisma.reminder.create({
      data: {
        vehicleId: defaultVehicleId,
        title,
        intervalKm,
        intervalDays,

        lastServiceDate: lastDate,
        lastServiceOdometer: currentOdometer,
        dueDate,
        dueOdometer,
        // set types
        type,
        expenseType,
        serviceType,

        justOneTime,
        byDistance,
        byTime,
        note,
      },
      select: { id: true },
    });

    if (!result) throw new HttpException('Error on create!', HttpStatus.BAD_REQUEST);

    return { success: true, data: { id: result.id } };
  }

  /**
   * 2. The Hook: Update Reminder after a Service is performed
   * Call this method immediately after creating a 'HistoryService' record.
   */
  async updateRemindersAfterService(defaultVehicleId: string, serviceDate: string, serviceOdometer: number) {
    // Find all active reminders for this vehicle that match this service type
    const reminders = await this.prisma.reminder.findMany({
      where: {
        vehicleId: defaultVehicleId,
        disabled: false,
      },
    });

    for (const reminder of reminders) {
      // Recalculate targets based on this new service event
      await this.prisma.reminder.update({
        where: { id: reminder.id },
        data: {
          lastServiceDate: serviceDate,
          lastServiceOdometer: serviceOdometer,
        },
      });
    }
  }

  /**
   * 3. The "Cron Job" Query
   * Run this once a day to find users who need an email/notification.
   */
  async findDueReminders() {
    const now = new Date();

    // We need to fetch vehicles to compare current odometer vs due odometer
    // OR simply check if date is passed.

    // Case A: Time-based is overdue
    const timeOverdue = await this.prisma.reminder.findMany({
      where: {
        disabled: false,
        dueDate: { lte: now }, // Due date is in the past or today
      },
      include: {
        vehicle: { include: { user: true } }, // Include user to get email
      },
    });

    // Case B: Km-based is overdue
    // Note: We need the vehicle's *current* odometer to check this.
    // This is computationally heavier if you have millions of cars,
    // but efficient for standard apps.
    const kmBasedReminders = await this.prisma.reminder.findMany({
      where: {
        disabled: false,
        dueOdometer: { not: null },
      },
      include: {
        vehicle: { include: { user: true } },
      },
    });

    // Filter kmBased where (Vehicle Current Odometer >= Reminder Due Odometer)
    // Assuming you have a way to get 'currentOdometer' on the vehicle model
    // (usually the max odometer from history)
    const kmOverdue = [];

    for (const r of kmBasedReminders) {
      // Fetch latest odometer for this vehicle
      const lastHistory = await this.prisma.historyVehicle.findFirst({
        where: { vehicleId: r.vehicleId },
        orderBy: { odometer: 'desc' },
        select: { odometer: true },
      });

      const currentOdo = lastHistory?.odometer || 0;

      if (r.dueOdometer && currentOdo >= r.dueOdometer) {
        kmOverdue.push(r);
      }
    }

    return {
      dueByDate: timeOverdue,
      dueByKm: kmOverdue,
    };
  }
}
