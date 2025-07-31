import { IResponseVehicle } from './vehicle.interface.js';

export interface IRequestStats {
  vehicleId: string;
  startDate?: string;
  endDate?: string;
}

export interface IStats {
  vehicle: IResponseVehicle;
  totalCost: number; // هزینه کل
  totalDistance: number; // مسافت کل طی شده
  totalFillUps: number; // تعداد باک پر شده
  totalFillQuality: number; // مقدار بنزین زده شده
  totalFuelFill: number; // تعداد پمپ بنزین رفته
  totalCostKm: number; // هزینه کل به ازای هر کیلومتر
  fuelAverage: number; // میانگین مصرف سوخت
  fuelCostAverageDay: number; // میانگین هزینه روزانه
  fuelCostAverageMonth: number; // میانگین هزینه ماهبانه
  fuelCostAverageKm: number; // میانگین هزینه به ازای هر کیلومتر

  expenseOtherCount: number; // تعداد هزینه های سایر موارد
  expenseFineCount: number; // تعداد جریمه ها
  expenseReimbursementCount: number; // تعداد پرداخت های قسط
  expenseInsurancesCount: number; // تعداد بیمه ها
  expenseParkingCount: number; // تعداد پارکینگ ها
  expenseTaxCount: number; // تعداد مالیات ها
  expenseTollsCount: number; // تعداد عوارض ها
  expenseRegistrationCount: number; // تعداد ثبت نام ها

  expenseOtherTotalCost: number;
  expenseFineTotalCost: number;
  expenseReimbursementTotalCost: number;
  expenseInsurancesTotalCost: number;
  expenseParkingTotalCost: number;
  expenseTaxTotalCost: number;
  expenseTollsTotalCost: number;
  expenseRegistrationTotalCost: number;
}
