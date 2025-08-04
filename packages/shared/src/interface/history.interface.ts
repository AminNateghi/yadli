import { IVehicleExpense } from './vehicle-expense.interface.js';
import { VehicleFuel } from './vehicle-fuel.interface.js';
import { IVehicleService } from './vehicle-service.interface.js';
import { IResponseVehicle } from './vehicle.interface.js';

const HistoryTypeEnum: {
  Fuel: 'Fuel';
  Service: 'Service';
  Expense: 'Expense';
} = {
  Fuel: 'Fuel',
  Service: 'Service',
  Expense: 'Expense',
};
export type HistoryTypeEnum = (typeof HistoryTypeEnum)[keyof typeof HistoryTypeEnum];

export interface IHistory {
  id: string;
  historyType: HistoryTypeEnum;
  dateTime: Date;
  odometer: number;
  price: number;
  place: string | null;
  note: string | null;
  fuel: VehicleFuel | null;
  expense: IVehicleExpense | null;
  service: IVehicleService | null;
}

export interface IRequestHistory {
  vehicleId: string;
}

export interface IResponseHistory {
  histories: IHistory[] | null;
  vehicle: IResponseVehicle | null;
}
