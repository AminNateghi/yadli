import { FuelType } from './vehicle.interface.js';

export interface VehicleFuel {
  id?: string;
  price: number;
  liters: number;
  fullTank: boolean;
}

export interface VehicleFuelCreate {
  fuel: Omit<VehicleFuel, 'id'>;
  dateTime: Date;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleFuelUpdate {
  id: string;
  fuel?: Partial<Omit<VehicleFuel, 'id'>>;
  dateTime?: Date;
  odometer?: number;
  price?: number;
  place?: string;
  note?: string;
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
