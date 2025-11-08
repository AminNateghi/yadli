import { ExpenseType } from './vehicle-expense.interface.js';
import { FuelType } from './vehicle.interface.js';

export interface VehicleFuel {
  id?: string;
  price: number;
  liters: number;
  fullTank: boolean;
}

export interface VehicleFuelForm {
  fuel?: Partial<Omit<VehicleFuel, 'id'>>;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleFuelCreate extends VehicleFuelForm {}

export interface VehicleFuelUpdate extends VehicleFuelForm {
  id?: string;
}

export interface VehicleFuelResponse {
  id: string;
  fuel: VehicleFuel;
  vehicleId: string;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleLastFuelResponse {
  price: number;
  dateTime: string;
  fuelType: FuelType;
  liters: number;
  fullTank: boolean;
}

export interface VehicleLastExpenseResponse {
  price: number;
  dateTime: string;
  expenseType: ExpenseType;
}
