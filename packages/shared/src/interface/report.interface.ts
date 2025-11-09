import { ExpenseType } from './vehicle-expense.interface.js';

export interface ReportSummaryDto {
  totalRecords: number; // تعداد کل رکوردها
  fromDate: string;
  toDate: string;

  cost: {
    totalCost: number; // هزینه کل
    byDay: number;
    byKm: number;
  };
  distance: {
    total: number; // مسافت کل (کیلومتر)
    dailyAverageKm: number;
  };
  refueling: {
    totalCost: number;
    byDay: number;
    byKm: number;
    fillUps: number; // تعداد زده شده
    totalVolume: number; // کل سوخت مصرفی (لیتر)
    generalAverage: number; // میانگین مصرف
    distanceBetweenFillUps: number;
    fillUpsPerMonth: number;
  };
  expense: {
    totalCost: number;
    byDay: number;
    byKm: number;
  };
  lastFuel: {
    price: number;
    perPrice: number;
    dateTime: string;
  };
  lastExpense: {
    price: number;
    type: ExpenseType;
    dateTime: string;
    count: number;
  };
  thisMonth: {
    fuelCost: number;
    expenseCost: number;
    count: number;
  };
  previousMonth: {
    fuelCost: number;
    expenseCost: number;
    count: number;
  };
}
