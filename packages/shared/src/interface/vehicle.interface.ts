const VehicleTypeEnum = {
  Car: 'Car',
  Motorcycle: 'Motorcycle',
  Pickup: 'Pickup',
  Bus: 'Bus',
  Agricultural: 'Agricultural',
  Cargo: 'Cargo',
  Mining: 'Mining',
} as const;
export type VehicleType = (typeof VehicleTypeEnum)[keyof typeof VehicleTypeEnum];

const FuelTypeEnum = {
  Other: 'Other',
  Petrol: 'Petrol',
  Electric: 'Electric',
  Diesel: 'Diesel',
  Gaseous: 'Gaseous',
  Hybrid: 'Hybrid',
} as const;
export type FuelType = (typeof FuelTypeEnum)[keyof typeof FuelTypeEnum];

export interface Vehicle {
  name: string;
  brandName: string | null;
  modelName: string | null;
  year: string | null;
  fuelType: FuelType | null;
  tankCapacity: number | null;
  licenseNo: string | null;
  vin: string | null;
  note: string | null;
  disabled: boolean;
}

export interface VehicleUpdate extends Vehicle {
  id: string;
}

// ======== responses api ==========
export interface UserVehiclesResponse {
  vehicles: VehicleItem[];
  defaultVehicle: VehicleItem;
}

export interface VehicleItem {
  id: string;
  name: string;
  brandName: string | null;
  disabled: boolean;
  fuelType: FuelType | null;
  tankCapacity: number | null;
}

export interface VehicleResponse extends Vehicle {
  id: string;
}
