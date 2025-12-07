import dayjs, { Dayjs } from 'dayjs';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from './../_orm/prisma.service';
import { BaseResponse, ById, ReminderDto, ReminderUpdateDto, ServiceType } from '@shared/dist';

@Injectable()
export class ReminderService {
  constructor(private prisma: PrismaService) {}

  // --- Helper Methods ---

  private remainingPercentByDates(start: Dayjs, target: Dayjs): number {
    const now = dayjs();
    const s = dayjs(start);
    const t = dayjs(target);
    const totalSpan = t.diff(s, 'day', true);

    if (totalSpan <= 0) return 0; // Avoid division by zero

    const passed = now.diff(s, 'day', true);
    const ratio = passed / totalSpan;

    return Math.max(0, Math.min(100, Math.round(ratio * 100)));
  }

  private remainingPercentByDistance(startOdo: number, targetOdo: number, currentOdo: number): number {
    const totalSpan = targetOdo - startOdo;
    if (totalSpan <= 0) return 0;

    const traveled = currentOdo - startOdo;
    const ratio = traveled / totalSpan;

    return Math.max(0, Math.min(100, Math.round(ratio * 100)));
  }

  // --- Main Methods ---

  private async lastOdometer(defaultVehicleId: string): Promise<number> {
    const resultOdometer = await this.prisma.historyVehicle.aggregate({
      where: { vehicleId: defaultVehicleId },
      _max: { odometer: true },
    });
    return resultOdometer._max.odometer ?? 0;
  }

  async list(defaultVehicleId: string): Promise<BaseResponse<ReminderDto[]>> {
    const reminders = await this.prisma.reminder.findMany({
      where: {
        vehicleId: defaultVehicleId,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!reminders) throw new HttpException('Error on list!', HttpStatus.BAD_REQUEST);

    // 1. Get Current Vehicle Odometer
    const lastOdometer = await this.lastOdometer(defaultVehicleId)
    const now = dayjs();

    const result: ReminderDto[] = reminders.map(reminder => {
      let percentagePassed = 0;
      let remainingDistance = 0;
      let remainingDays = 0;

      // --- A. Distance Calculation ---
      if ((reminder.reminderType === 'Distance' && reminder.distanceKm !== null) || reminder.reminderType === 'Both') {
        // Remaining
        remainingDistance = reminder.distanceKm! - lastOdometer;

        // Percent
        const startOdo = lastOdometer || 0;
        const distPercent = this.remainingPercentByDistance(startOdo, reminder.distanceKm!, lastOdometer);
        percentagePassed = distPercent;
      }

      // --- B. Time Calculation ---
      if (reminder.reminderType === 'Time' && reminder.lastTriggered !== null) {
        if (reminder.frequency == 'OneTime') {
          percentagePassed = this.remainingPercentByDates(now, dayjs(reminder.fixedDate));
        } else if (reminder.frequency == 'Recurring') {
          percentagePassed = this.remainingPercentByDates(now, dayjs().add(reminder.relativeDays!, 'day'));
        }
      }

      return {
        id: reminder.id,
        disabled: reminder.disabled, // Note: DB field might be 'isEnabled' or 'disabled' depending on schema. Assuming 'disabled' here based on your code.
        title: reminder.title,
        reminderType: reminder.reminderType as any,
        percentagePassed: percentagePassed,
        remainingDistance: remainingDistance,
        remainingDays: remainingDays,
      };
    });

    return { success: true, data: result };
  }

  async update(payload: ReminderUpdateDto, defaultVehicleId: string): Promise<BaseResponse<ById>> {
    // 1. Fetch current reminder to get Anchor points (Last Service Date/Odo)
    const existingReminder = await this.prisma.reminder.findUnique({
      where: { id: payload.id },
    });

    if (!existingReminder) {
      throw new HttpException('Reminder not found', HttpStatus.NOT_FOUND);
    }

    const dataToUpdate: any = {
      title: payload.title,
      note: payload.note,
      reminderType: payload.reminderType,
      frequency: payload.frequency,
      disabled: payload.disabled,
      serviceType: payload.serviceType,
      expenseType: payload.expenseType,
    };

    // 2. Handle Time Logic
    if (payload.reminderType === 'Time' || payload.reminderType === 'Both') {
      // Map DTO 'relativeDays' -> DB 'intervalDays'
      if (payload.relativeDays !== undefined) {
        dataToUpdate.intervalDays = payload.relativeDays;
      }

      // Recalculate Due Date
      if (payload.timeType === 'FixedDate' && payload.fixedDate) {
        dataToUpdate.dueDate = new Date(payload.fixedDate);
        dataToUpdate.intervalDays = null; // Clear interval if switching to fixed
      } else if (payload.timeType === 'RelativeDays' && payload.relativeDays) {
        // Calculate due date based on LAST SERVICE date + New Interval
        const anchorDate = existingReminder.lastTriggered || new Date();
        dataToUpdate.dueDate = dayjs(anchorDate).add(payload.relativeDays, 'day').toDate();
      }
    }

    // 3. Handle Distance Logic
    if (payload.reminderType === 'Distance' || payload.reminderType === 'Both') {
      // Map DTO 'distanceKm' -> DB 'intervalKm'
      if (payload.distanceKm !== undefined) {
        dataToUpdate.intervalKm = payload.distanceKm;

        // Recalculate Due Odometer based on LAST SERVICE Odo + New Interval
        const lastOdometer = await this.lastOdometer(defaultVehicleId)
        dataToUpdate.distanceKm = lastOdometer + payload.distanceKm;
      }
    }

    const result = await this.prisma.reminder.update({
      where: { id: payload.id },
      data: dataToUpdate,
    });

    return { success: true, data: { id: result.id } };
  }

  async delete(payload: ById): Promise<BaseResponse<null>> {
    const result = await this.prisma.reminder.delete({
      where: { id: payload.id },
    });
    if (!result) throw new HttpException('Error on delete!', HttpStatus.BAD_REQUEST);
    return { success: true };
  }

  /**
   * The Hook: Update Reminder after a Service is performed.
   * CALL THIS when a HistoryService is created.
   */
  async updateRemindersTriggered(
    vehicleId: string,
    serviceType: ServiceType,
    eventDate: Date | string,
    eventOdometer: number
  ) {
    if (!serviceType) return; // Cannot match reminders without a type

    // 1. Find active reminders for this vehicle AND this specific service type
    const reminders = await this.prisma.reminder.findMany({
      where: {
        vehicleId: vehicleId,
        // Assuming your schema has 'disabled' or 'isEnabled'.
        // Based on your code snippet, you used 'disabled: false'.
        disabled: false,
        serviceType: serviceType,
      },
    });

    const actualDate = dayjs(eventDate);

    for (const reminder of reminders) {
      const updateData: any = {
        lastServiceDate: actualDate.toDate(),
        lastServiceOdometer: eventOdometer,
      };

      // Only Recurring reminders get a new Due Date/Odo.
      // OneTime reminders just get completed.
      if (reminder.frequency === 'Recurring') {
        // A. Recalculate Time
        if (
          (reminder.reminderType === 'Time' || reminder.reminderType === 'Both') &&
          reminder.nextTriggerDate
        ) {
          updateData.dueDate = actualDate.add(reminder.relativeDays!, 'day').toDate();
        }

        // B. Recalculate Distance
        if (
          (reminder.reminderType === 'Distance' || reminder.reminderType === 'Both') &&
          reminder.nextTriggerDistance // We need an interval
        ) {
          updateData.distanceKm = eventOdometer + reminder.nextTriggerDistance;
        }
      } else {
        // OneTime Reminder: Disable it after it happens
        updateData.disabled = true;
        updateData.dueDate = null;
        updateData.distanceKm = null;
      }

      await this.prisma.reminder.update({
        where: { id: reminder.id },
        data: updateData,
      });
    }
  }
}
