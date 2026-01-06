import { ID } from './base.interface.js';

const ExpenseTypeEnum = {
  Other: 'Other',
  Buy: 'Buy',
  Sell: 'Sell',
  Reimbursement: 'Reimbursement',
  Fine: 'Fine',
  Tolls: 'Tolls',
  Tax: 'Tax',
  Parking: 'Parking',
  Registration: 'Registration',
  CertificateRenewal: 'CertificateRenewal',
  InsuranceSecondPerson: 'InsuranceSecondPerson',
  InsuranceBody: 'InsuranceBody',
  TechnicalInspection: 'TechnicalInspection',
} as const;
export type ExpenseType = (typeof ExpenseTypeEnum)[keyof typeof ExpenseTypeEnum];

export interface VehicleExpense extends ID {
  type: ExpenseType;
}

export interface VehicleExpenseForm {
  expense: VehicleExpense;
  vehicleId: string;
  dateTime: string;
  odometer: number;
  price: number;
  place?: string;
  note?: string;
}

export interface VehicleExpenseCreate extends VehicleExpenseForm {}

export interface VehicleExpenseUpdate extends VehicleExpenseForm {
  id?: string;
}

export interface VehicleExpenseResponse extends VehicleExpenseForm {
  id: string;
}

export interface VehicleExpenseUpdateRequest extends VehicleExpenseForm, ID {}
