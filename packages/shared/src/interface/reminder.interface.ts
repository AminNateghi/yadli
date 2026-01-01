import { ById } from './base.interface.js';
import { HistoryType } from './history.interface.js';
import { ExpenseType } from './vehicle-expense.interface.js';
import { ServiceType } from './vehicle-service.interface.js';

const ReminderTypeEnum = {
  OneTime: 'OneTime',
  Recurring: 'Repeating',
} as const;
export type ReminderType = (typeof ReminderTypeEnum)[keyof typeof ReminderTypeEnum];

interface ReminderStatusDto {
  dueKm: number;
  dueDate: Date | null;
  kmRemaining: number;
  daysRemaining: number | null;
  kmProgress: number;
  shouldNotify: boolean;
}

interface ReminderFormDto {
  vehicleId: string;
  title: string;
  note?: string;

  type: ReminderType;

  // One Time
  targetDate?: string;
  targetKm?: number;

  // Repeating
  lastServiceDate?: string;
  lastServiceKm?: number;
  intervalDays?: number;
  intervalKm?: number;

  // history type
  historyType: HistoryType;
  serviceType: ServiceType | null;
  expenseType: ExpenseType | null;
}

export interface ReminderCreateDto extends ReminderFormDto {}

export interface ReminderUpdateDto extends ReminderFormDto, ById {
  disabled?: boolean;
}

export interface ReminderDto extends ReminderFormDto, ById {}

export interface ReminderListDto extends ReminderDto {
  status: ReminderStatusDto;
}

export interface ReminderCompleteDto {
  reminderId: string;
  date: string;
  odometer: number;
  price: number;
  note?: string;
}
