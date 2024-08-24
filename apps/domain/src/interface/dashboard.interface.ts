import { IResponseVehicle } from "./vehicle.interface";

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
  lastFuelCost: number; // هزینه اخرین بزنین
  lastFuelQuality: number; // مقدار آخرین بنزین
}
