export enum FuelTypeEnum {
  Other = 0,
  Petrol = 1,
  Electric = 2,
  Diesel = 3,
  Gaseous = 4,
  Hybrid = 5,
}

export interface IVehicle {
  name: string;
  brandName: string | null;
  modelName: string | null;
  year: number | null;
  fuelType: FuelTypeEnum;
  licenseNo: string | null;
  vin: string | null;
  description: string | null;
}

export interface IVehicleUpdate extends IVehicle {
  id: string;
}
