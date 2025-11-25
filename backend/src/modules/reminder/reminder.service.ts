import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import { ReminderCreateDto } from '@shared/dist';
import dayjs from 'dayjs';
import { Reminder } from 'modules/_orm/generated';

@Injectable()
export class ReminderService {
  private readonly logger = new Logger(ReminderService.name);

  constructor(private prisma: PrismaService) {}

  async list(vehicleId: string): Promise<Reminder[]> {
    return this.prisma.reminder.findMany({
      where: { vehicleId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: ReminderCreateDto) {
    const { vehicleId, title, intervalKm, intervalDays, currentOdometer, currentDate } = dto;

    const now = currentDate || new Date();

    // Calculate initial targets
    const dueDate = intervalDays ? dayjs(now).add(intervalDays, 'day').toDate() : null;
    const dueOdometer = intervalKm ? currentOdometer + intervalKm : null;

    return this.prisma.reminder.create({
      data: {
        vehicleId,
        title,
        intervalKm,
        intervalDays,
        // Set the anchor to "Now" effectively starting the timer
        lastServiceDate: now,
        lastServiceOdometer: currentOdometer,
        dueDate,
        dueOdometer,
      },
    });
  }

  /**
   * 2. The Hook: Update Reminder after a Service is performed
   * Call this method immediately after creating a 'HistoryService' record.
   */
  async updateRemindersAfterService(vehicleId: string, serviceDate: Date, serviceOdometer: number) {
    // Find all active reminders for this vehicle that match this service type
    const reminders = await this.prisma.reminder.findMany({
      where: {
        vehicleId,
        isEnabled: true,
      },
    });

    for (const reminder of reminders) {
      // Recalculate targets based on this new service event
      const newDueDate = reminder.intervalDays ? dayjs(serviceDate).add(reminder.intervalDays, 'day').toDate() : null;

      const newDueOdometer = reminder.intervalKm ? serviceOdometer + reminder.intervalKm : null;

      await this.prisma.reminder.update({
        where: { id: reminder.id },
        data: {
          lastServiceDate: serviceDate,
          lastServiceOdometer: serviceOdometer,
          dueDate: newDueDate,
          dueOdometer: newDueOdometer,
        },
      });

      this.logger.log(`Reset reminder '${reminder.title}' for vehicle ${vehicleId}`);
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
        isEnabled: true,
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
        isEnabled: true,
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
