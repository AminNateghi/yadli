import { ID } from './base.interface.js';

const ServiceTypeEnum: {
  Other: 'Other';
  AirConditioning: 'AirConditioning';
  Battery: 'Battery';
  BreakSystem: 'BreakSystem';
  CarWash: 'CarWash';
  Lubricants: 'Lubricants';
  Tires: 'Tires';
  Coolant: 'Coolant';
  SuspensionSystem: 'SuspensionSystem';
  Engine: 'Engine';
  Repair: 'Repair';
  Tuning: 'Tuning';
  Body: 'Body';
} = {
  Other: 'Other',
  AirConditioning: 'AirConditioning',
  Battery: 'Battery',
  BreakSystem: 'BreakSystem',
  CarWash: 'CarWash',
  Lubricants: 'Lubricants',
  Tires: 'Tires',
  Coolant: 'Coolant',
  SuspensionSystem: 'SuspensionSystem',
  Engine: 'Engine',
  Repair: 'Repair',
  Tuning: 'Tuning',
  Body: 'Body',
};
export type ServiceTypeEnum = (typeof ServiceTypeEnum)[keyof typeof ServiceTypeEnum];

export interface VehicleService extends ID {
  type: ServiceTypeEnum;
}

export interface IRequestFormVehicleService {
  service: VehicleService;
  vehicleId: string;
  dateTime: Date;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface IRequestUpdateVehicleService extends IRequestFormVehicleService, ID {}

export interface IResponseFormVehicleService {
  service: VehicleService;
  vehicleId: string;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}
