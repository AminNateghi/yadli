export type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: `${Exclude<K, symbol>}` | `${Exclude<K, symbol>}.${NestedKeyOf<T[K]>}`;
    }[keyof T]
  : '';

export interface TranslationKeys {
  app: App;
  message: Message;
  theme: Theme;
  navigation: Navigation;
  login: Login;
  code: Code;
  vehicles: Vehicles;
  vehicleForm: VehicleForm;
  vehicleCreate: VehicleCreate;
  vehicleUpdate: VehicleUpdate;
}

interface VehicleCreate {
  title: string;
  toastSuccess: string;
  toastError: string;
}

interface VehicleUpdate {
  title: string;
  toastSuccess: string;
  toastError: string;
}

interface vehicleForm {
  info: string;
  name: string;
  brandName: string;
  modelName: string;
  year: string;
  fuelType: string;
  tankCapacity: string;
  licenseNo: string;
  vin: string;
  note: string;
  optional: string;
}

interface Vehicles {
  title: string;
  listTitle: string;
}

interface Code {
  title: string;
  subTitle: string;
  timerMessage: string;
  submit: string;
  sendAgain: string;
}

interface Login {
  title: string;
  subTitle: string;
  email: string;
  submit: string;
}

interface Navigation {
  timeline: string;
  dashboard: string;
  vehicle: string;
}

interface Theme {
  actionButton: string;
  dark: string;
  light: string;
  auto: string;
}

interface Message {
  lang: string;
  required: string;
  emailMessage: string;
}

interface App {
  name: string;
  ok: string;
  close: string;
}
