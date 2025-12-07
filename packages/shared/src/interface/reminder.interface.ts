import { ById } from './base.interface.js';
import { HistoryType } from './history.interface.js';
import { ExpenseType } from './vehicle-expense.interface.js';
import { ServiceType } from './vehicle-service.interface.js';

const ReminderTypeEnum = {
  Distance: 'Distance',
  Time: 'Time',
  Both: 'Both',
} as const;
export type ReminderType = (typeof ReminderTypeEnum)[keyof typeof ReminderTypeEnum];

const ReminderTimeTypeEnum = {
  FixedDate: 'FixedDate',
  RelativeDays: 'RelativeDays',
} as const;
export type ReminderTimeType = (typeof ReminderTimeTypeEnum)[keyof typeof ReminderTimeTypeEnum];

const ReminderFrequencyEnum = {
  OneTime: 'OneTime',
  Recurring: 'Recurring',
} as const;
export type ReminderFrequency = (typeof ReminderFrequencyEnum)[keyof typeof ReminderFrequencyEnum];

export interface ReminderDto {
  id: string;
  title: string;
  reminderType: ReminderType;
  disabled: boolean;
  remainingDistance: number; // مسافت مانده
  remainingDays?: number; // روز مانده
  percentagePassed: number; // درصد طی شده
}

interface ReminderFormDto {
  title: string;
  note?: string;
  reminderType: ReminderType;
  timeType: ReminderTimeType;
  fixedDate?: Date;
  relativeDays?: number;
  distanceKm?: number;
  frequency: ReminderFrequency;
  type: HistoryType;
  serviceType: ServiceType | null;
  expenseType: ExpenseType | null;
}

export interface ReminderCreateDto extends ReminderFormDto {}

export interface ReminderUpdateDto extends ReminderFormDto, ById {
  disabled?: boolean;
}
