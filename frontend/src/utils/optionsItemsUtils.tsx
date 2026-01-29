import { NestedKeyOf, TranslationKeys } from '@components/language-switcher/TranslationKeys';

export const serviceNeedToCheck: string[] = [
  'EngineOil',
  'TimingBelt',
  'SparkPlug',
  'GearboxOil',
  'ClutchPlate',
  'DifferentialOil',
  'Wiper',
  'FrontBrakePads',
  'BackBrakePads',
  'BrakeOil',
  'Tires',
  'HydraulicOil',
  'Coolant',
  'Thermostat',
  'GasCharging',
  'Battery',
];

export const expenseNeedToCheck: string[] = [
  'CertificateRenewal',
  'InsuranceSecondPerson',
  'InsuranceBody',
  'TechnicalInspection',
];

export function reminderRepeatTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 0, label: t('reminderDays.ZeroDays') },
    { value: 3, label: t('reminderDays.ThreeDays') },
    { value: 7, label: t('reminderDays.OneWeek') },
    { value: 14, label: t('reminderDays.TwoWeeks') },
    { value: 30, label: t('reminderDays.OneMonth') },
    { value: 90, label: t('reminderDays.ThreeMonths') },
    { value: 270, label: t('reminderDays.SixMonths') },
    { value: 365, label: t('reminderDays.OneYear') },
    { value: 540, label: t('reminderDays.YearAndHalf') },
    { value: 730, label: t('reminderDays.TwoYears') },
    { value: 1825, label: t('reminderDays.FiveYears') },
  ];
}

export function reminderTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 'OneTime', label: t('reminderForm.justOneTime') },
    { value: 'Repeating', label: t('reminderForm.repeatEvery') },
  ];
}

export function historyTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    { value: 'Fuel', label: t(`reminderType.Fuel`) },
    { value: 'Service', label: t(`reminderType.Service`) },
    { value: 'Expense', label: t(`reminderType.Expense`) },
    { value: 'Notification', label: t(`reminderType.Notification`) },
  ];
}

export function expenseTypeOptions(t: (key: NestedKeyOf<TranslationKeys>) => string) {
  return [
    // { value: 'Buy', label: t('expenseType.Buy') },
    // { value: 'Sell', label: t('expenseType.Sell') },
    { value: 'Reimbursement', label: t('expenseType.Reimbursement') },
    { value: 'Fine', label: t('expenseType.Fine') },
    { value: 'Tolls', label: t('expenseType.Tolls') },
    { value: 'Tax', label: t('expenseType.Tax') },
    { value: 'Parking', label: t('expenseType.Parking') },
    { value: 'Registration', label: t('expenseType.Registration') },
    { value: 'CertificateRenewal', label: t('expenseType.CertificateRenewal') },
    { value: 'TechnicalInspection', label: t('expenseType.TechnicalInspection') },
    { value: 'InsuranceSecondPerson', label: t('expenseType.InsuranceSecondPerson') },
    { value: 'InsuranceBody', label: t('expenseType.InsuranceBody') },
    { value: 'Other', label: t(`expenseType.Other`) },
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
    {
      label: <span>{t('serviceType.GroupEngine')}</span>,
      title: 'manager',
      options: [
        { value: 'EngineRepair', label: t('serviceType.EngineRepair') },
        { value: 'EngineOil', label: t('serviceType.EngineOil') },
        { value: 'TimingBelt', label: t('serviceType.TimingBelt') },
        { value: 'CylinderHeadGasket', label: t('serviceType.CylinderHeadGasket') },
        { value: 'SparkPlug', label: t('serviceType.SparkPlug') },
        { value: 'FuelAdditive', label: t('serviceType.FuelAdditive') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupGearbox')}</span>,
      title: 'manager',
      options: [
        { value: 'GearboxRepair', label: t('serviceType.GearboxRepair') },
        { value: 'GearboxOil', label: t('serviceType.GearboxOil') },
        { value: 'ClutchPlate', label: t('serviceType.ClutchPlate') },
        { value: 'DifferentialOil', label: t('serviceType.DifferentialOil') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupBody')}</span>,
      title: 'manager',
      options: [
        { value: 'BodySmoothing', label: t('serviceType.BodySmoothing') },
        { value: 'BodyPainting', label: t('serviceType.BodyPainting') },
        { value: 'BumperMaking', label: t('serviceType.BumperMaking') },
        { value: 'Glass', label: t('serviceType.Glass') },
        { value: 'Wiper', label: t('serviceType.Wiper') },
        { value: 'CarWash', label: t('serviceType.CarWash') },
        { value: 'BodyCover', label: t('serviceType.BodyCover') },
        { value: 'SeatRepair', label: t('serviceType.SeatRepair') },
        { value: 'Silencing', label: t('serviceType.Silencing') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupUndercarriage')}</span>,
      title: 'manager',
      options: [
        { value: 'FrontSystem', label: t('serviceType.FrontSystem') },
        { value: 'AxlesSystem', label: t('serviceType.AxlesSystem') },
        { value: 'SuspensionSystem', label: t('serviceType.SuspensionSystem') },
        { value: 'ExhaustSystem', label: t('serviceType.ExhaustSystem') },
        { value: 'Catalyst', label: t('serviceType.Catalyst') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupSuspension')}</span>,
      title: 'manager',
      options: [
        { value: 'FrontBrakePads', label: t('serviceType.FrontBrakePads') },
        { value: 'BackBrakePads', label: t('serviceType.BackBrakePads') },
        { value: 'BrakeOil', label: t('serviceType.BrakeOil') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupRadiatorSystem')}</span>,
      title: 'manager',
      options: [
        { value: 'RadiatorRepair', label: t('serviceType.RadiatorRepair') },
        { value: 'AirConditioning', label: t('serviceType.AirConditioning') },
        { value: 'Coolant', label: t('serviceType.Coolant') },
        { value: 'Thermostat', label: t('serviceType.Thermostat') },
        { value: 'GasCharging', label: t('serviceType.GasCharging') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupSteeringSystem')}</span>,
      title: 'manager',
      options: [
        { value: 'SteeringRepair', label: t('serviceType.SteeringRepair') },
        { value: 'HydraulicOil', label: t('serviceType.HydraulicOil') },
        { value: 'Tires', label: t('serviceType.Tires') },
        { value: 'TiresTiresRepair', label: t('serviceType.TiresRepair') },
        { value: 'Ring', label: t('serviceType.Ring') },
      ],
    },

    {
      label: <span>{t('serviceType.GroupElectrical')}</span>,
      title: 'manager',
      options: [
        { value: 'ElectricalRepair', label: t('serviceType.ElectricalRepair') },
        { value: 'Battery', label: t('serviceType.Battery') },
        { value: 'Alternator', label: t('serviceType.Alternator') },
        { value: 'Lamp', label: t('serviceType.Lamp') },
        { value: 'VideoSound', label: t('serviceType.VideoSound') },
      ],
    },

    { value: 'Tuning', label: t('serviceType.Tuning') },
    { value: 'Other', label: t('serviceType.Other') },
  ];
}
