import { VehicleExpense } from './vehicle-expense.interface.js';
import { VehicleFuel } from './vehicle-fuel.interface.js';
import { VehicleServiceDto } from './vehicle-service.interface.js';
import { VehicleResponse } from './vehicle.interface.js';

const HistoryTypeEnum: {
  Fuel: 'Fuel';
  Service: 'Service';
  Expense: 'Expense';
  Notification: 'Notification';
} = {
  Fuel: 'Fuel',
  Service: 'Service',
  Expense: 'Expense',
  Notification: 'Notification',
};
export type HistoryTypeEnum = (typeof HistoryTypeEnum)[keyof typeof HistoryTypeEnum];

export interface History {
  id: string;
  historyType: HistoryTypeEnum;
  dateTime: Date;
  odometer: number;
  price: number;
  place: string | null;
  note: string | null;
  distance: number;
  fuel: VehicleFuel | null;
  expense: VehicleExpense | null;
  service: VehicleServiceDto | null;
}

export interface HistoryRequest {
  vehicleId: string;
}

export interface HistoryResponse {
  histories: History[] | null;
  vehicle: VehicleResponse | null;
}
