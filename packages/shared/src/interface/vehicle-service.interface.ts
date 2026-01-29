import { ID } from './base.interface.js';

const ServiceTypeEnum = {
  Other: 'Other',
  FuelAdditive: 'FuelAdditive',
  EngineRepair: 'EngineRepair',
  EngineOil: 'EngineOil',
  TimingBelt: 'TimingBelt',
  CylinderHeadGasket: 'CylinderHeadGasket',
  SparkPlug: 'SparkPlug',
  GearboxRepair: 'GearboxRepair',
  GearboxOil: 'GearboxOil',
  ClutchPlate: 'ClutchPlate',
  DifferentialOil: 'DifferentialOil',
  BodySmoothing: 'BodySmoothing',
  BodyPainting: 'BodyPainting',
  BumperMaking: 'BumperMaking',
  Glass: 'Glass',
  Wiper: 'Wiper',
  CarWash: 'CarWash',
  BodyCover: 'BodyCover',
  SeatRepair: 'SeatRepair',
  Silencing: 'Silencing',
  FrontSystem: 'FrontSystem',
  AxlesSystem: 'AxlesSystem',
  SuspensionSystem: 'SuspensionSystem',
  ExhaustSystem: 'ExhaustSystem',
  Catalyst: 'Catalyst',
  FrontBrakePads: 'FrontBrakePads',
  BackBrakePads: 'BackBrakePads',
  BrakeOil: 'BrakeOil',
  Tires: 'Tires',
  TiresRepair: 'TiresRepair',
  Ring: 'Ring',
  SteeringRepair: 'SteeringRepair',
  HydraulicOil: 'HydraulicOil',
  RadiatorRepair: 'RadiatorRepair',
  AirConditioning: 'AirConditioning',
  Coolant: 'Coolant',
  Thermostat: 'Thermostat',
  GasCharging: 'GasCharging',
  ElectricalRepair: 'ElectricalRepair',
  Battery: 'Battery',
  Alternator: 'Alternator',
  Lamp: 'Lamp',
  VideoSound: 'VideoSound',
  Tuning: 'Tuning',
} as const;
export type ServiceType = (typeof ServiceTypeEnum)[keyof typeof ServiceTypeEnum];

export interface VehicleService extends ID {
  type: ServiceType;
}

export interface VehicleServiceDto {
  service: VehicleService;
  vehicleId: string;
  dateTime: Date;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleServiceCreateDto extends VehicleServiceDto {}

export interface VehicleServiceUpdateDto extends VehicleServiceDto, ID {}
