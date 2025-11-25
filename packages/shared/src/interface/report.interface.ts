import { ExpenseType } from './vehicle-expense.interface.js';

interface ExpenseWithTypeItem {
  type: ExpenseType;
  total: number;
  count: number;
}

export interface ReportSummaryDto {
  totalRecords: number; // تعداد کل رکوردها
  fromDate: string;
  toDate: string;

  cost: {
    totalCost: number; // هزینه کل
    byDay: number;
    byMonth: number;
    byKm: number;
  };
  distance: {
    total: number; // مسافت کل (کیلومتر)
    dailyAverageKm: number;
    MonthlyAverageKm: number;
  };
  refueling: {
    totalCost: number;
    byDay: number;
    byMonth: number;
    byKm: number;
    fillUps: number; // تعداد زده شده
    totalVolume: number; // کل سوخت مصرفی (لیتر)
    generalAverage: number; // میانگین مصرف
    distanceBetweenFillUps: number;
    fillUpsPerMonth: number;
  };
  expense: {
    totalCost: number; // Total of all expenses EXCLUDING Buy and Sell
    byDay: number;
    byKm: number;
    buy: {
      totalAmount: number;
      date: string;
    };
    sell: {
      totalAmount: number;
      date: string;
    };
    withType: ExpenseWithTypeItem[];
  };
  service: {
    totalCost: number;
    byDay: number;
    byKm: number;
  }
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
