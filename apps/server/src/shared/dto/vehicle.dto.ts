import { IVehicle } from '../interface/vehicle.interface';

export class VehicleCreateDto implements IVehicle {
  name: string;
  brandName: string;
  modelName: string;
  year: number;
  fuelType: number;
  licenseNo: string;
  vin: string;
  description?: string;
}
