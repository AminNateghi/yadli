interface Option {
  value: string;
  label: string;
  children?: Option[];
}

const options: Option[] = [
  {
    value: 'Engine',
    label: 'موتور',
    children: [
      {
        value: 'EngineRepair',
        label: 'تعمیرات موتور',
      },
      {
        value: 'EngineOil',
        label: 'روغن موتور',
      },
      {
        value: 'TimingBelt',
        label: 'تسمه تایم و دینام',
      },
      {
        value: 'CylinderHeadGasket',
        label: 'واشر سرسیلندر',
      },
      {
        value: 'SparkPlug',
        label: 'شمع و وایر',
      },
    ],
  },
  {
    value: 'Gearbox',
    label: 'گیربکس',
    children: [
      {
        value: 'GearboxRepair',
        label: 'تعمیرات گیربکس',
      },
      {
        value: 'GearboxOil',
        label: 'روغن گیربکس',
      },
      {
        value: 'ClutchPlate',
        label: 'صفحه کلاچ',
      },
      {
        value: 'DifferentialOil',
        label: 'روغن دیفرانسیل',
      },
    ],
  },
  {
    value: 'CarBody',
    label: 'بدنه',
    children: [
      {
        value: 'BodySmoothing',
        label: 'صافکاری',
      },
      {
        value: 'BodyPainting',
        label: 'رنگ کاری',
      },
      {
        value: 'BumperMaking',
        label: 'سپرسازی',
      },
      {
        value: 'Glass',
        label: 'شیشه‌ها',
      },
      {
        value: 'Wiper',
        label: 'برف پاک کن',
      },
      {
        value: 'CarWash',
        label: 'کارواش',
      },
      {
        value: 'BodyCover',
        label: 'سرامیک، کاور بدنه',
      },
      {
        value: 'SeatRepair',
        label: 'تودوزی و صندلی',
      },
      {
        value: 'Silencing',
        label: 'صداگیری',
      },
    ],
  },
  {
    value: 'Undercarriage',
    label: 'زیربندی',
    children: [
      {
        value: 'FrontSystem',
        label: 'سیستم جلوبندی',
      },
      {
        value: 'AxlesSystem',
        label: 'سیستم اکسل‌ها',
      },
      {
        value: 'SuspensionSystem',
        label: 'کمک فنر',
      },
      {
        value: 'ExhaustSystem',
        label: 'سیستم اگزوز',
      },
      {
        value: 'Catalyst',
        label: 'کاتالیزور',
      },
    ],
  },
  {
    value: 'Suspension',
    label: 'تعلیق',
    children: [
      {
        value: 'FrontBrakePads',
        label: 'لنت ترمز جلو',
      },
      {
        value: 'BackBrakePads',
        label: 'لنت ترمز عقب',
      },
      {
        value: 'BrakeOil',
        label: 'روغن ترمز',
      },
    ],
  },
  {
    value: 'SteeringSystem',
    label: 'فرمان',
    children: [
      {
        value: 'SteeringRepair',
        label: 'تعمیرات فرمان',
      },
      {
        value: 'HydraulicOil',
        label: 'روغن هیدرولیک فرمان',
      },
      {
        value: 'Tires',
        label: 'لاستیک',
      },
      {
        value: 'Ring',
        label: 'رینگ',
      },
    ],
  },
  {
    value: 'RadiatorSystem',
    label: 'خنک کننده',
    children: [
      {
        value: 'RadiatorRepair',
        label: 'تعمیرات رادیاتور',
      },
      {
        value: 'AirConditioning',
        label: 'تعمیرات کولر و بخاری',
      },
      {
        value: 'Coolant',
        label: 'ضد یخ',
      },
      {
        value: 'Thermostat',
        label: 'ترموستات',
      },
      {
        value: 'GasCharging',
        label: 'شارژ گاز کولر',
      },
    ],
  },
  {
    value: 'Electrical',
    label: 'برقی',
    children: [
      {
        value: 'ElectricalRepair',
        label: 'تعمیرات برقی',
      },
      {
        value: 'Battery',
        label: 'باتری',
      },
      {
        value: 'Alternator',
        label: 'دینام',
      },
      {
        value: 'Lamp',
        label: 'لامپ و هدلایت',
      },
      {
        value: 'VideoSound',
        label: 'صوتی تصویری',
      },
    ],
  },
  {
    value: 'Expense',
    label: 'هزینه',
    children: [
      {
        value: 'Buy',
        label: 'خرید خودرو',
      },
      {
        value: 'Sell',
        label: 'فروش خودرو',
      },
      {
        value: 'Reimbursement',
        label: 'پرداخت قسط',
      },
      {
        value: 'Fine',
        label: 'جریمه',
      },
      {
        value: 'Tolls',
        label: 'عوارض',
      },
      {
        value: 'Tax',
        label: 'مالیات',
      },
      {
        value: 'Parking',
        label: 'پارکینگ',
      },
      {
        value: 'Registration',
        label: 'ثبت و اسناد',
      },
      {
        value: 'CertificateRenewal',
        label: 'تمدید گواهینامه',
      },
      {
        value: 'InsuranceSecondPerson',
        label: 'بیمه شخص ثالث',
      },
      {
        value: 'InsuranceBody',
        label: 'بیمه بدنه',
      },
      {
        value: 'TechnicalInspection',
        label: 'معاینه فنی',
      },
    ],
  },
  {
    value: 'Tuning',
    label: 'تیونینگ',
  },
  {
    value: 'Other',
    label: 'سایر موارد',
  },
];
