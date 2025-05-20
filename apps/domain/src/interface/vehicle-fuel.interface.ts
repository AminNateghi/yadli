import { ID } from './base.interface';

export interface IVehicleFuel extends ID {
  price: number;
  liters: number;
  fullTank: boolean;
}

export interface IRequestFormVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: string;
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
