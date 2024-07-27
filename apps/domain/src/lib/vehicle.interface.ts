export const FuelTypeEnum: {
  Other: 'Other';
  Petrol: 'Petrol';
  Electric: 'Electric';
  Diesel: 'Diesel';
  Gaseous: 'Gaseous';
  Hybrid: 'Hybrid';
} = {
  Other: 'Other',
  Petrol: 'Petrol',
  Electric: 'Electric',
  Diesel: 'Diesel',
  Gaseous: 'Gaseous',
  Hybrid: 'Hybrid',
};

export type FuelTypeEnum = (typeof FuelTypeEnum)[keyof typeof FuelTypeEnum];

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

// ======== responses api ==========
export interface IResponseUserVehicles {
  id: string;
  name: string;
  brandName: string;
}
