export interface IVehicleFuel {
  odometer: number;
  price: number;
  liters: number;
  totalCost: number;
  fullTank: boolean;
  place?: string;
  note?: string;
}

export interface IRequestVehicleFuel {
  fuel: IVehicleFuel;
  vehicleId: string;
  dateTime: Date;
}
