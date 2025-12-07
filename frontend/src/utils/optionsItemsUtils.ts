import { NestedKeyOf, TranslationKeys } from '@components/language-switcher/TranslationKeys';

export function expenseTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 'Fine', label: t(`expenseType.fine`) },
    { value: 'Reimbursement', label: t(`expenseType.reimbursement`) },
    { value: 'Insurances', label: t(`expenseType.insurances`) },
    { value: 'Parking', label: t(`expenseType.parking`) },
    { value: 'Tax', label: t(`expenseType.tax`) },
    { value: 'Tolls', label: t(`expenseType.tolls`) },
    { value: 'Registration', label: t(`expenseType.registration`) },
    { value: 'Other', label: t(`expenseType.other`) },
  ];
}

export function fuelTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 'Petrol', label: t(`fuelType.petrol`) },
    { value: 'Diesel', label: t(`fuelType.diesel`) },
    { value: 'Electric', label: t(`fuelType.electric`) },
    { value: 'Gaseous', label: t(`fuelType.gaseous`) },
    { value: 'Hybrid', label: t(`fuelType.hybrid`) },
    { value: 'Other', label: t(`fuelType.other`) },
  ];
}

export function serviceTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 'Engine', label: t(`serviceType.Engine`) },
    { value: 'Lubricants', label: t(`serviceType.Lubricants`) },
    { value: 'Body', label: t(`serviceType.Body`) },
    { value: 'SuspensionSystem', label: t(`serviceType.SuspensionSystem`) },
    { value: 'Battery', label: t(`serviceType.Battery`) },
    { value: 'CarWash', label: t(`serviceType.CarWash`) },
    { value: 'BreakSystem', label: t(`serviceType.BreakSystem`) },
    { value: 'Tires', label: t(`serviceType.Tires`) },
    { value: 'AirConditioning', label: t(`serviceType.AirConditioning`) },
    { value: 'Coolant', label: t(`serviceType.Coolant`) },
    { value: 'Repair', label: t(`serviceType.Repair`) },
    { value: 'Tuning', label: t(`serviceType.Tuning`) },
    { value: 'Other', label: t(`serviceType.Other`) },
  ];
}
