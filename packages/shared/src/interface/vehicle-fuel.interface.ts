import { ID } from './base.interface.js';

export interface IVehicleFuel extends ID {
  price: number;
  liters: number;
  fullTank: boolean;
}

export interface IRequestFormVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: Date;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface IRequestUpdateVehicleFuel extends IRequestFormVehicleFuel, ID {}

export interface IResponseFormVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}
