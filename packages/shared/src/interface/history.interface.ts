import { VehicleExpense } from './vehicle-expense.interface.js';
import { VehicleFuel } from './vehicle-fuel.interface.js';
import { VehicleService } from './vehicle-service.interface.js';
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
export type HistoryType = (typeof HistoryTypeEnum)[keyof typeof HistoryTypeEnum];

export interface VehicleFuelExtra extends VehicleFuel {
  distance?: number;
  avgConsumption?: number;
}

export interface History {
  id: string;
  historyType: HistoryType;
  dateTime: Date;
  odometer: number;
  price: number;
  place: string | null;
  note: string | null;
  distance: number;
  fuel: VehicleFuelExtra | null;
  expense: VehicleExpense | null;
  service: VehicleService | null;
}

export interface HistoryRequest {
  vehicleId: string;
}

export interface HistoryResponse {
  histories: History[] | null;
  vehicle: VehicleResponse | null;
}
