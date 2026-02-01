export type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: `${Exclude<K, symbol>}` | `${Exclude<K, symbol>}.${NestedKeyOf<T[K]>}`;
    }[keyof T]
  : '';

export interface TranslationKeys {
  app: App;
  message: Message;
  theme: Theme;
  language: Language;
  menu: Menu;
  historyType: HistoryType;
  expenseType: ExpenseType;
  serviceType: ServiceType;
  navigation: Navigation;
  login: Login;
  vehicleSwitcher: VehicleSwitcher;
  vehicles: Vehicles;
  vehicle: Vehicle;
  withoutVehicle: WithoutVehicle;
  vehicleForm: VehicleForm;
  vehicleCreate: VehicleCreate;
  vehicleUpdate: VehicleUpdate;
  vehicleDelete: VehicleDelete;
  vehicleDisable: VehicleDisable;
  vehicleEnable: VehicleEnable;
  fuelType: FuelType;
  vehicleFuelCreate: VehicleFuel;
  vehicleFuelUpdate: VehicleFuel;
  vehicleFuelDelete: VehicleFuelDelete;
  operationTab: OperationTab;
  timelineTab: TimelineTab;
  reportTab: ReportTab;
  expenseForm: ExpenseForm;
  expenseCreate: Title;
  expenseUpdate: Title;
  expenseUpdateBuy: ExpenseBuy;
  serviceForm: ServiceForm;
  serviceCreate: Title;
  serviceUpdate: Title;
  vehicleExpenseLevel: VehicleExpenseLevel;
  updateApplication: UpdateApplication;
  reminderType: ReminderType;
  reminderDays: ReminderDays;
  reminderMode: ReminderMode;
  reminderForm: ReminderForm;
  notifications: Notifications;
  profile: Profile;
  serviceSuggestion: ServiceSuggestion;
  feedback: Feedback;
  feedbackType: feedbackType;
}

interface Language {
  title: string;
  enFormal: string;
  faFormal: string;
  faInformal: string;
}

interface HistoryType {
  fuel: string;
  service: string;
  expense: string;
}

interface VehicleSwitcher {
  selected: string;
  empty: string;
  chooseOne: string;
}

interface Vehicle {
  name: string;
  namePlaceholder: string;
  brandName: string;
  brandNamePlaceholder: string;
  modelName: string;
  modelNamePlaceholder: string;
  year: string;
  yearPlaceholder: string;
  fuelType: string;
  fuelTypePlaceholder: string;
  tankCapacity: string;
  tankCapacityPlaceholder: string;
  licenseNo: string;
  licenseNoPlaceHolder: string;
  vin: string;
  vinPlaceHolder: string;
  note: string;
  notePlaceholder: string;
  price: string;
  pricePlaceholder: string;
  totalPrice: string;
  totalPricePlaceholder: string;
  liter: string;
  literPlaceholder: string;
  fullTank: string;
  fullTankPlaceholder: string;
  date: string;
  datePlaceholder: string;
  odometer: string;
  odometerPlaceholder: string;
  place: string;
  placePlaceholder: string;
  lastOdometer: string;
  lastOdometerError: string;
}

interface VehicleCreate {
  title: string;
  toastSuccess: string;
  toastError: string;
  titleBuy: string;
  odometer: string;
  odometerPlaceholder: string;
  price: string;
  pricePlaceholder: string;
  date: string;
  datePlaceholder: string;
  place: string;
  placePlaceholder: string;
}

interface VehicleUpdate {
  title: string;
  toastSuccess: string;
  toastError: string;
  actionSection: string;
}

interface VehicleForm {
  info: string;
  name: string;
  namePlaceholder: string;
  brandName: string;
  modelName: string;
  modelNamePlaceholder: string;
  year: string;
  yearPlaceholder: string;
  fuelType: string;
  fuelTypePlaceholder: string;
  tankCapacity: string;
  licenseNo: string;
  vin: string;
  note: string;
  optional: string;
}

interface Vehicles {
  title: string;
  edit: string;
  listTitle: string;
  disabled: string;
}

interface WithoutVehicle {
  title: string;
  add: string;
}

interface Login {
  loginTitle: string;
  loginSubTitle: string;
  email: string;
  submitButton: string;
  codeTitle: string;
  codeSubTitle: string;
  timerMessage: string;
  loginButton: string;
  sendAgain: string;
  codeIncorrect: string;
}

interface Navigation {
  timeline: string;
  report: string;
  operation: string;
}

interface Theme {
  title: string;
  dark: string;
  light: string;
  auto: string;
  fontSize: string;
  font: string;
}

interface Message {
  lang: string;
  required: string;
  emailMessage: string;
  new: string;
  default: string;
  liter: string;
  kw: string;
  km: string;
  consumption: string;
  price: string;
  days: string;
  daysLeft: string;
  welcome: string;
  validationFailed: string;
  yearInvalid: string;
  confirm: string;
  ok: string;
  close: string;
  cancel: string;
  yes: string;
  no: string;
  save: string;
  add: string;
  edit: string;
  delete: string;
  disabled: string;
  toastSuccess: string;
  toastError: string;
  toastSave: string;
  toastEdit: string;
  toastDelete: string;
  userRegister: string;
  noDate: string;
  noConnectionTitle: string;
  noConnectionDescription: string;
  noConnectionRefreshButton: string;
}

interface App {
  name: string;
  version: string;
  about: string;
}

interface FuelType {
  other: string;
  petrol: string;
  electric: string;
  diesel: string;
  gaseous: string;
  hybrid: string;
}

interface VehicleDelete {
  title: string;
  label: string;
  success: string;
  message: string;
  subMessage: string;
}

interface VehicleDisable {
  title: string;
  label: string;
  success: string;
  message: string;
  subMessage: string;
}

interface VehicleEnable {
  title: string;
  label: string;
  success: string;
  message: string;
}

interface VehicleFuel {
  title: string;
}

interface VehicleFuelDelete {
  title: string;
  label: string;
  message: string;
}

interface OperationTab {
  title: string;
  fuelTitle: string;
  fuelPreviousTransaction: string;
  fuelCaption: string;
  fuelAddButton: string;
  fuelFirstTime: string;
  expenseTitle: string;
  expensePreviousTransaction: string;
  expenseCaption: string;
  expenseAddButton: string;
  expenseFirstTime: string;
  serviceTitle: string;
  servicePreviousTransaction: string;
  serviceCaption: string;
  serviceAddButton: string;
  serviceFirstTime: string;
}

interface TimelineTab {
  title: string;
  description: string;
  ago: string;
  fuelCaption: string;
  expenseCaption: string;
  serviceCaption: string;
  emptyTitle: string;
  emptyDescription: string;
}

interface ExpenseType {
  Other: string;
  Buy: string;
  Sell: string;
  Reimbursement: string;
  Fine: string;
  Tolls: string;
  Tax: string;
  Parking: string;
  Registration: string;
  CertificateRenewal: string;
  InsuranceSecondPerson: string;
  InsuranceBody: string;
  TechnicalInspection: string;
}

interface ServiceType {
  FuelAdditive: string;
  GroupEngine: string;
  GroupGearbox: string;
  GroupBody: string;
  GroupUndercarriage: string;
  GroupSuspension: string;
  GroupSteeringSystem: string;
  GroupRadiatorSystem: string;
  GroupElectrical: string;
  Other: string;
  EngineRepair: string;
  EngineOil: string;
  TimingBelt: string;
  CylinderHeadGasket: string;
  SparkPlug: string;
  GearboxRepair: string;
  GearboxOil: string;
  ClutchPlate: string;
  DifferentialOil: string;
  BodySmoothing: string;
  BodyPainting: string;
  BumperMaking: string;
  Glass: string;
  Wiper: string;
  CarWash: string;
  BodyCover: string;
  SeatRepair: string;
  Silencing: string;
  FrontSystem: string;
  AxlesSystem: string;
  SuspensionSystem: string;
  ExhaustSystem: string;
  Catalyst: string;
  FrontBrakePads: string;
  BackBrakePads: string;
  BrakeOil: string;
  Tires: string;
  TiresRepair: string;
  Ring: string;
  SteeringRepair: string;
  HydraulicOil: string;
  RadiatorRepair: string;
  AirConditioning: string;
  Coolant: string;
  Thermostat: string;
  GasCharging: string;
  ElectricalRepair: string;
  Battery: string;
  Alternator: string;
  Lamp: string;
  VideoSound: string;
  Tuning: string;
}

interface ExpenseForm {
  expenseType: string;
  price: string;
  expenseTypePlaceholder: string;
  pricePlaceholder: string;
  deleteConfirmMessage: string;
  deleteLabel: string;
  deleteTitle: string;
}

interface ServiceForm {
  serviceType: string;
  serviceTypePlaceholder: string;
  price: string;
  pricePlaceholder: string;
  deleteConfirmMessage: string;
  deleteLabel: string;
  deleteTitle: string;
  tireExpire: string;
  tireExpirePlaceholder: string;
}

interface Title {
  title: string;
}

interface ReportTab {
  title: string;
  reportFromTo: string;
  totalRecords: string;
  fromDate: string;
  toDate: string;
  cost: string;
  service: string;
  totalCost: string;
  totalExpenseCost: string;
  totalServiceCost: string;
  costByKm: string;
  costByDay: string;
  distance: string;
  totalDistance: string;
  distanceDailyAverage: string;
  refueling: string;
  refuelingTotalCost: string;
  refuelingTotalVolumes: string;
  refuelingFillUps: string;
  refuelingByDay: string;
  refuelingByKm: string;
  refuelingDistanceBetweenFillUps: string;
  refuelingFillUpsPerMonth: string;
  refuelingGeneralAverage: string;
  vehicleStatus: string;
  buyDate: string;
  buyPrice: string;
  expenseStatus: string;
}

interface Menu {
  vehicleManagement: string;
  profile: string;
  signOut: string;
  reminders: string;
  notification: string;
  about: string;
  feedback: string;
}

interface VehicleExpenseLevel {
  Economic: string;
  LowExpense: string;
  Average: string;
  HighExpense: string;
  MoneyPit: string;
}

interface UpdateApplication {
  title: string;
  message: string;
  updateButton: string;
}

interface ReminderType {
  Fuel: string;
  Service: string;
  Expense: string;
  Notification: string;
}

interface ReminderDays {
  ZeroDays: string;
  ThreeDays: string;
  OneWeek: string;
  TwoWeeks: string;
  OneMonth: string;
  ThreeMonths: string;
  SixMonths: string;
  OneYear: string;
  YearAndHalf: string;
  TwoYears: string;
  FiveYears: string;
}

interface ReminderMode {
  ByDistance: string;
  ByTime: string;
  Both: string;
}

interface ReminderForm {
  titleCreate: string;
  titleEdit: string;
  titleComplete: string;
  titleList: string;
  title: string;
  reminderType: string;
  dueOdometer: string;
  dueOdometerPlaceholder: string;
  isEnabled: string;
  note: string;
  notePlaceholder: string;
  repeatLabel: string;
  justOneTime: string;
  repeatEvery: string;
  byDistance: string;
  byDistanceJustOne: string;
  byTime: string;
  byDate: string;
  reminderMode: string;
  daysReminding: string;
  distanceReminding: string;
  distancePassed: string;
  emptyCaption: string;
  buttonAdd: string;
  actionSection: string;
  deleteTitle: string;
  deleteLabel: string;
  deleteMessage: string;
  completeAlertDescription: string;
  dateLabel: string;
  validationDate: string;
  priceLabel: string;
  isDone: string;
  reminder: string;
  needReminder: string;
  reminderDescriptionForService: string;
  reminderDescriptionForExpense: string;
}

interface Notifications {
  title: string;
  emptyMessage: string;
  isRead: string;
  markAllAsRead: string;
  deleteAll: string;
}

interface Profile {
  title: string;
  emptyCaption: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  mobile: string;
}

interface ServiceSuggestion {
  EngineOil: string;
  TimingBelt: string;
  SparkPlug: string;
  GearboxOil: string;
  ClutchPlate: string;
  DifferentialOil: string;
  Wiper: string;
  FrontBrakePads: string;
  BackBrakePads: string;
  BrakeOil: string;
  Tires: string;
  HydraulicOil: string;
  Coolant: string;
  Thermostat: string;
  GasCharging: string;
  Battery: string;
}

interface Feedback {
  listTitle: string;
  createTitle: string;
  newButton: string;
  emptyCaption: string;
  createInfo1: string;
  createInfo2: string;
  createInfo3: string;
  createInfo4: string;
  createInfo5: string;
  createInfo6: string;
  createInfo7: string;
  submitButton: string;
  textPlaceholder: string;
  noResponse: string;
  markAsRead: string;
}

interface feedbackType {
  Sent: string;
  Read: string;
  Responded: string;
  Closed: string;
}
