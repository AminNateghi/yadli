const FuelTypeEnum: {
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
export type FuelType = (typeof FuelTypeEnum)[keyof typeof FuelTypeEnum];

export interface IVehicle {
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

export interface IVehicleUpdate extends IVehicle {
  id: string;
}

export interface IRequestVehicle {
  id: string;
}

// ======== responses api ==========
export interface IResponseUserVehicles {
  id: string;
  name: string;
  brandName: string | null;
  disabled: boolean;
}

export interface IResponseVehicle extends IVehicle {
  id: string;
}
