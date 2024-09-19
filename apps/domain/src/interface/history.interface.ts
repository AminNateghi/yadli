import { IVehicleFuel } from './vehicle-fuel.interface';
import { IResponseVehicle } from './vehicle.interface';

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
  fuel: IVehicleFuel;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface IRequestHistory {
  vehicleId: string;
}

export interface IResponseHistory {
  histories: IHistory[] | null;
  vehicle: IResponseVehicle | null;
}
