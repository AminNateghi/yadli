import { HistoryType } from './history.interface.js';
import { ExpenseType } from './vehicle-expense.interface.js';
import { ServiceType } from './vehicle-service.interface.js';

export interface ReminderDto {
  id: string;
  vehicleId: string;
  title: string;
  type: HistoryType;
  serviceType: ServiceType | null;
  expenseType: ExpenseType | null;
  intervalKm: number | null;
  intervalDays: number | null;
  lastServiceDate: Date;
  lastServiceOdometer: number;
  dueDate: Date | null;
  dueOdometer: number | null;
  disabled: boolean;
  note: string | null;
  justOneTime: boolean; // true: just one time, false: repeat
  byDistance: boolean; // true: by distance
  byTime: boolean; // true: by time

  remainingDistance: number;
  remainingDays: number;
  remainingPercent: number;
}

export interface ReminderCreateDto {
  title: string;
  type: HistoryType;
  serviceType: ServiceType | null;
  expenseType: ExpenseType | null;
  intervalKm?: number | null;
  intervalDays?: number | null;
  justOneTime: boolean; // true: just one time, false: repeat
  byDistance: boolean; // true: by distance
  byTime: boolean; // true: by time
  note?: string | null;
}
