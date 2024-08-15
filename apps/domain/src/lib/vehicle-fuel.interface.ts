import { ID } from './base.interface';

export interface IVehicleFuel extends ID {
  odometer: number;
  price: number;
  liters: number;
  totalCost: number;
  fullTank: boolean;
  place?: string;
  note?: string;
}

export interface IRequestFormVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: Date;
}

export interface IRequestUpdateVehicleFuel extends IRequestFormVehicleFuel, ID {}

export interface IResponseFormVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: string;
}
