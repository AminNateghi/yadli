import { ID } from './base.interface.js';

const ExpenseTypeEnum: {
  Other: 'Other';
  Fine: 'Fine';
  Reimbursement: 'Reimbursement';
  Insurances: 'Insurances';
  Parking: 'Parking';
  Tax: 'Tax';
  Tolls: 'Tolls';
  Registration: 'Registration';
  Buy: 'Buy';
  Sell: 'Sell';
} = {
  Other: 'Other',
  Fine: 'Fine',
  Reimbursement: 'Reimbursement',
  Insurances: 'Insurances',
  Parking: 'Parking',
  Tax: 'Tax',
  Tolls: 'Tolls',
  Registration: 'Registration',
  Buy: 'Buy',
  Sell: 'Sell',
};
export type ExpenseTypeEnum = (typeof ExpenseTypeEnum)[keyof typeof ExpenseTypeEnum];

export interface VehicleExpense extends ID {
  type: ExpenseTypeEnum;
}

export interface VehicleExpenseRequest {
  expense: VehicleExpense;
  vehicleId: string;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleExpenseUpdateRequest extends VehicleExpenseRequest, ID {}
