import { FuelType, VehicleType } from './vehicle.interface.js';

export interface PanelVehicleDto {
  id: string;
  name: string;
  brandName: string | null;
  modelName: string | null;
  year: string | null;
  licenseNo: string | null;
  vin: string | null;
  fuelType: FuelType | null;
  vehicleType: VehicleType | null;
  tankCapacity: number | null;
  note: string | null;
  disabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}
