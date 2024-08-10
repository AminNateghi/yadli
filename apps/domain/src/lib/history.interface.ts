import { IVehicleFuel } from './vehicle-fuel.interface';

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
  fuel?: IVehicleFuel;
}
