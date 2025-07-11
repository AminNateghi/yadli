export interface IVehiclesBrand extends IVehicleNames {
  children?: IVehicleBrandChild[];
}

interface IVehicleBrandChild extends IVehicleNames {
  children?: IVehicleNames[];
}

interface IVehicleNames {
  nameEn: string;
  nameFa: string;
}

export const VEHICLE_BRANDS: IVehiclesBrand[] = [
  {
    nameEn: 'Audi',
    nameFa: 'آئودی',
    children: [
      {
        nameEn: 'Audi Q4 e-tron',
        nameFa: 'آئودی کیو 4 ای ترون',
      },
      {
        nameEn: 'Audi Q5 e-tron',
        nameFa: 'آئودی کیو 5 ای ترون',
      },
      {
        nameEn: 'Audi A3 Sedan',
        nameFa: 'آئودی A3 Sedan',
      },
      {
        nameEn: 'Audi A4',
        nameFa: 'آئودی A4',
      },
      {
        nameEn: 'Audi Q5',
        nameFa: 'آئودی Q5',
      },
      {
        nameEn: 'Audi TT',
        nameFa: 'آئودی TT',
        children: [
          {
            nameEn: 'Audi TT convertible',
            nameFa: 'آئودی TT کروک',
          },
          {
            nameEn: 'Audi TT coupe',
            nameFa: 'آئودی TT کوپه',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Arisan',
    nameFa: 'آریسان',
    children: [
      {
        nameEn: 'Arisan Arisan',
        nameFa: 'وانت آریسان',
        children: [
          {
            nameEn: 'Arisan Arisan petrol',
            nameFa: 'وانت آریسان بنزینی',
          },
          {
            nameEn: 'Arisan Arisan Bi-fuel',
            nameFa: 'وانت آریسان دوگانه سوز',
          },
        ],
      },
      {
        nameEn: 'Arisan Arisun 2',
        nameFa: 'وانت آریسان 2',
      },
    ],
  },
  {
    nameEn: 'Ario',
    nameFa: 'آریو',
    children: [
      {
        nameEn: 'Ario automatic-1600cc',
        nameFa: 'آریو اتوماتیک 1600cc',
      },
      {
        nameEn: 'Ario manual-1500cc',
        nameFa: 'آریو دنده‌ای 1500cc',
      },
      {
        nameEn: 'Ario manual-1600cc',
        nameFa: 'آریو دنده‌ای 1600cc',
      },
    ],
  },
  {
    nameEn: 'Alfa Romeo',
    nameFa: 'آلفارومئو',
    children: [
      {
        nameEn: 'Alfa Romeo 4C',
        nameFa: 'آلفارومئو 4C',
      },
      {
        nameEn: 'Alfa Romeo Giulietta',
        nameFa: 'آلفارومئو جولیتا',
      },
      {
        nameEn: 'Alfa Romeo MiTo',
        nameFa: 'آلفارومئو میتو',
      },
    ],
  },
  {
    nameEn: 'Amico',
    nameFa: 'آمیکو وانت',
    children: [
      {
        nameEn: 'Amico Araz',
        nameFa: 'وانت آمیکو آراز',
        children: [
          {
            nameEn: 'Amico Araz singledifferential',
            nameFa: 'وانت آمیکو آراز تک دیفرانسیل',
          },
          {
            nameEn: 'Amico Araz doubledifferential',
            nameFa: 'وانت آمیکو آراز دو دیفرانسیل',
          },
        ],
      },
      {
        nameEn: 'Amico Asna',
        nameFa: 'وانت آمیکو آسنا',
        children: [
          {
            nameEn: 'Amico Asna M 244',
            nameFa: 'وانت آمیکو آسنا ام 244',
          },
          {
            nameEn: 'Amico Asna petrol',
            nameFa: 'وانت آمیکو آسنا بنزینی',
          },
          {
            nameEn: 'Amico Asna Bi-fuel',
            nameFa: 'وانت آمیکو آسنا دوگانه سوز',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Avatr',
    nameFa: 'آواتار',
    children: [
      {
        nameEn: 'Avatr 11',
        nameFa: 'آواتار 11',
      },
    ],
  },
  {
    nameEn: 'Opel',
    nameFa: 'اپل',
    children: [
      {
        nameEn: 'Opel Astra Station',
        nameFa: 'اپل آسترا استیشن',
      },
      {
        nameEn: 'Opel Astra',
        nameFa: 'اپل آسترا سدان',
        children: [
          {
            nameEn: 'Opel Astra new',
            nameFa: 'اپل آسترا سدان جدید',
          },
          {
            nameEn: 'Opel Astra old',
            nameFa: 'اپل آسترا سدان قدیم',
          },
        ],
      },
      {
        nameEn: 'Opel Astra Hatchback',
        nameFa: 'اپل آسترا هاچبک',
        children: [
          {
            nameEn: 'Opel Astra Hatchback 1400cc',
            nameFa: 'اپل آسترا هاچبک 1400cc',
          },
          {
            nameEn: 'Opel Astra Hatchback 1600cc',
            nameFa: 'اپل آسترا هاچبک 1600cc',
          },
        ],
      },
      {
        nameEn: 'Opel Omega',
        nameFa: 'اپل امگا',
      },
      {
        nameEn: 'Opel Insignia',
        nameFa: 'اپل اینسیگنیا',
      },
      {
        nameEn: 'Opel Calibra',
        nameFa: 'اپل کالیبرا',
      },
      {
        nameEn: 'Opel CROSS LAND',
        nameFa: 'اپل کراس لند',
      },
      {
        nameEn: 'Opel Corsa',
        nameFa: 'اپل کورسا',
        children: [
          {
            nameEn: 'Opel Corsa automatic',
            nameFa: 'اپل کورسا اتوماتیک',
          },
          {
            nameEn: 'Opel Corsa new',
            nameFa: 'اپل کورسا دنده‌ای اتاق جدید',
          },
          {
            nameEn: 'Opel Corsa old',
            nameFa: 'اپل کورسا دنده‌ای اتاق قدیم',
          },
        ],
      },
      {
        nameEn: 'Opel Mokka',
        nameFa: 'اپل موکا',
      },
      {
        nameEn: 'Opel Vectra',
        nameFa: 'اپل وکترا',
      },
    ],
  },
  {
    nameEn: 'Eres',
    nameFa: 'ارس (ایرس)',
    children: [
      {
        nameEn: 'Eres hm5',
        nameFa: 'ارس hm5',
      },
      {
        nameEn: 'Eres m7',
        nameFa: 'ارس m7',
      },
    ],
  },
  {
    nameEn: 'SWM',
    nameFa: 'اس‌دبلیو‌ام',
    children: [
      {
        nameEn: 'SWM G01',
        nameFa: 'اس‌دبلیو‌ام G01',
      },
      {
        nameEn: 'SWM G01 F',
        nameFa: 'اس‌دبلیو‌ام G01 F',
      },
    ],
  },
  {
    nameEn: 'SKYWELL',
    nameFa: 'اسکای ول',
    children: [
      {
        nameEn: 'SKYWELL ET5',
        nameFa: 'اسکای ول ای تی 5 برقی',
      },
    ],
  },
  {
    nameEn: 'Smart',
    nameFa: 'اسمارت',
    children: [
      {
        nameEn: 'Smart Fortwo',
        nameFa: 'اسمارت فور 2',
      },
      {
        nameEn: 'Smart Forfour',
        nameFa: 'اسمارت فور 4',
      },
    ],
  },
  {
    nameEn: 'Škoda',
    nameFa: 'اشکودا',
    children: [
      {
        nameEn: 'Škoda Superb',
        nameFa: 'اشکودا سوپرب',
      },
      {
        nameEn: 'Škoda Karoq',
        nameFa: 'اشکودا Karoq',
      },
      {
        nameEn: 'Škoda Octavia',
        nameFa: 'اشکودا Octavia',
      },
    ],
  },
  {
    nameEn: 'Oldsmobile',
    nameFa: 'الدزمبیل',
    children: [
      {
        nameEn: 'Oldsmobile Regency',
        nameFa: 'الدزمبیل ریجنسی',
      },
      {
        nameEn: 'Oldsmobile Cutlass',
        nameFa: 'الدزمبیل کاتلاس',
      },
    ],
  },
  {
    nameEn: 'MG',
    nameFa: 'ام‌جی',
    children: [
      {
        nameEn: 'MG 3',
        nameFa: 'ام‌جی 3',
      },
      {
        nameEn: 'MG 350',
        nameFa: 'ام‌جی 350',
      },
      {
        nameEn: 'MG 360',
        nameFa: 'ام‌جی 360',
        children: [
          {
            nameEn: 'MG 360 automatic',
            nameFa: 'ام‌جی 360 اتوماتیک',
          },
          {
            nameEn: 'MG 360 automatic-turbo',
            nameFa: 'ام‌جی 360 اتوماتیک توربو',
          },
          {
            nameEn: 'MG 360 manual',
            nameFa: 'ام‌جی 360 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'MG 4 EV XPOWER',
        nameFa: 'ام‌جی 4 ای وی ایکس پاور',
      },
      {
        nameEn: 'MG MG 5',
        nameFa: 'ام‌جی 5',
      },
      {
        nameEn: 'MG 550',
        nameFa: 'ام‌جی 550',
      },
      {
        nameEn: 'MG 6',
        nameFa: 'ام‌جی 6',
        children: [
          {
            nameEn: 'MG 6 Magnette',
            nameFa: 'ام‌جی 6 مگنت',
          },
          {
            nameEn: 'MG 6 New',
            nameFa: 'ام‌جی 6 نیو',
          },
          {
            nameEn: 'MG 6 GT',
            nameFa: 'ام‌جی 6 GT',
          },
        ],
      },
      {
        nameEn: 'MG TORRES',
        nameFa: 'ام‌جی تورس',
      },
      {
        nameEn: 'MG Roewe D7',
        nameFa: 'ام‌جی رووی دی 7',
      },
      {
        nameEn: 'MG Cyberster',
        nameFa: 'ام‌جی سایبرستر',
      },
      {
        nameEn: 'MG GS',
        nameFa: 'ام‌جی GS',
      },
      {
        nameEn: 'MG GT',
        nameFa: 'ام‌جی GT',
      },
      {
        nameEn: 'MG RX5',
        nameFa: 'ام‌جی RX5',
      },
    ],
  },
  {
    nameEn: 'MVM',
    nameFa: 'ام‌وی‌ام',
    children: [
      {
        nameEn: 'MVM Arizo 5 sport FL',
        nameFa: 'ام وی ام Arizo 5 sport fl',
      },
      {
        nameEn: 'MVM 110',
        nameFa: 'ام‌وی‌ام 110',
        children: [
          {
            nameEn: 'MVM 110 3 cylinder',
            nameFa: 'ام‌وی‌ام 110 ۳ سیلندر',
          },
          {
            nameEn: 'MVM 110 automatic-4 cylinder',
            nameFa: 'ام‌وی‌ام 110 اتوماتیک ۴ سیلندر',
          },
          {
            nameEn: 'MVM 110 manual-4 cylinder',
            nameFa: 'ام‌وی‌ام 110 دنده‌ای ۴ سیلندر',
          },
        ],
      },
      {
        nameEn: 'MVM 110S',
        nameFa: 'ام‌وی‌ام 110S',
        children: [
          {
            nameEn: 'MVM 110S sport-luxury',
            nameFa: 'ام‌وی‌ام 110S اسپرت لاکچری',
          },
          {
            nameEn: 'MVM 110S comfort',
            nameFa: 'ام‌وی‌ام 110S کامفورت',
          },
          {
            nameEn: 'MVM 110S luxury',
            nameFa: 'ام‌وی‌ام 110S لاکچری',
          },
        ],
      },
      {
        nameEn: 'MVM 315 Sedan',
        nameFa: 'ام‌وی‌ام 315 صندوق‌دار',
        children: [
          {
            nameEn: 'MVM 315 Sedan sedan-sport',
            nameFa: 'ام‌وی‌ام 315 صندوق‌دار اسپرت',
          },
          {
            nameEn: 'MVM 315 Sedan basic',
            nameFa: 'ام‌وی‌ام 315 صندوق‌دار ساده',
          },
        ],
      },
      {
        nameEn: 'MVM 315 hatchback',
        nameFa: 'ام‌وی‌ام 315 هاچبک',
        children: [
          {
            nameEn: 'MVM 315 hatchback sport-excellent',
            nameFa: 'ام‌وی‌ام 315 هاچبک اسپرت اکسلنت',
          },
          {
            nameEn: 'MVM 315 hatchback sport-luxury',
            nameFa: 'ام‌وی‌ام 315 هاچبک اسپرت لاکچری',
          },
          {
            nameEn: 'MVM 315 hatchback basic',
            nameFa: 'ام‌وی‌ام 315 هاچبک ساده',
          },
        ],
      },
      {
        nameEn: 'MVM 315 Hatchback Plus',
        nameFa: 'ام‌وی‌ام 315 هاچبک پلاس',
      },
      {
        nameEn: 'MVM 530',
        nameFa: 'ام‌وی‌ام 530',
      },
      {
        nameEn: 'MVM 550',
        nameFa: 'ام‌وی‌ام 550',
        children: [
          {
            nameEn: 'MVM 550 automatic',
            nameFa: 'ام‌وی‌ام 550 اتوماتیک',
          },
          {
            nameEn: 'MVM 550 manual',
            nameFa: 'ام‌وی‌ام 550 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'MVM X22',
        nameFa: 'ام‌وی‌ام X22',
        children: [
          {
            nameEn: 'MVM X22 automatic-sport',
            nameFa: 'ام‌وی‌ام X22 اتوماتیک اسپرت',
          },
          {
            nameEn: 'MVM X22 automatic-sport-excellent',
            nameFa: 'ام‌وی‌ام X22 اتوماتیک اسپرت اکسلنت',
          },
          {
            nameEn: 'MVM X22 automatic-sport-luxury',
            nameFa: 'ام‌وی‌ام X22 اتوماتیک اسپرت لاکچری',
          },
          {
            nameEn: 'MVM X22 automatic',
            nameFa: 'ام‌وی‌ام X22 اتوماتیک ساده',
          },
          {
            nameEn: 'MVM X22 automatic-luxury',
            nameFa: 'ام‌وی‌ام X22 اتوماتیک لاکچری',
          },
          {
            nameEn: 'MVM X22 manual-sport-excellent',
            nameFa: 'ام‌وی‌ام X22 دنده‌ای اسپرت اکسلنت',
          },
          {
            nameEn: 'MVM X22 manual-sport-luxury',
            nameFa: 'ام‌وی‌ام X22 دنده‌ای اسپرت لاکچری',
          },
          {
            nameEn: 'MVM X22 manual-basic',
            nameFa: 'ام‌وی‌ام X22 دنده‌ای ساده',
          },
          {
            nameEn: 'MVM X22 manual-luxury',
            nameFa: 'ام‌وی‌ام X22 دنده‌ای لاکچری',
          },
        ],
      },
      {
        nameEn: 'MVM X22pro',
        nameFa: 'ام‌وی‌ام X22 Pro',
        children: [
          {
            nameEn: 'MVM X22pro MT',
            nameFa: 'ام وی ام X22pro MT',
          },
          {
            nameEn: 'MVM X22pro Excellent',
            nameFa: 'ام‌وی‌ام X22 Pro اکسلنت',
          },
          {
            nameEn: 'MVM X22pro IE',
            nameFa: 'ام‌وی‌ام X22 Pro IE',
          },
        ],
      },
      {
        nameEn: 'MVM X33',
        nameFa: 'ام‌وی‌ام X33',
        children: [
          {
            nameEn: 'MVM X33 automatic',
            nameFa: 'ام‌وی‌ام X33 اتوماتیک',
          },
          {
            nameEn: 'MVM X33 manual',
            nameFa: 'ام‌وی‌ام X33 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'MVM X33 X33',
        nameFa: 'ام‌وی‌ام X33 Cross (اومودا C3)',
      },
      {
        nameEn: 'MVM X33S',
        nameFa: 'ام‌وی‌ام X33 S',
        children: [
          {
            nameEn: 'MVM X33S sport',
            nameFa: 'ام‌وی‌ام X33 S اسپرت',
          },
          {
            nameEn: 'MVM X33S basic',
            nameFa: 'ام‌وی‌ام X33 S ساده',
          },
          {
            nameEn: 'MVM X33S New Face',
            nameFa: 'ام‌وی‌ام X33 S نیوفیس',
          },
        ],
      },
      {
        nameEn: 'MVM X55',
        nameFa: 'ام‌وی‌ام X55',
        children: [
          {
            nameEn: 'MVM X55 Excellent',
            nameFa: 'ام‌وی‌ام X55 اکسلنت',
          },
          {
            nameEn: 'MVM X55 Excellent-sport',
            nameFa: 'ام‌وی‌ام X55 اکسلنت اسپرت',
          },
        ],
      },
      {
        nameEn: 'MVM X55 Pro',
        nameFa: 'ام‌وی‌ام X55 Pro',
        children: [
          {
            nameEn: 'MVM X55 Pro Excellent',
            nameFa: 'ام‌وی‌ام X55 Pro اکسلنت',
          },
          {
            nameEn: 'MVM X55 Pro Excellent-sport',
            nameFa: 'ام‌وی‌ام X55 Pro اکسلنت اسپرت',
          },
          {
            nameEn: 'MVM X55 Pro IE',
            nameFa: 'ام‌وی‌ام X55 Pro IE',
          },
          {
            nameEn: 'MVM X55 Pro IE Sport',
            nameFa: 'ام‌وی‌ام X55 Pro IE اسپرت',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Iran Khodro',
    nameFa: 'ایران خودرو',
    children: [
      {
        nameEn: 'Iran Khodro RIRA EV',
        nameFa: 'ایران خودرو ری را',
      },
      {
        nameEn: 'Iran Khodro LUNA GRE EV',
        nameFa: 'ایران خودرو لونا GRE برقی',
      },
    ],
  },
  {
    nameEn: 'Isuzu',
    nameFa: 'ایسوزو',
    children: [
      {
        nameEn: 'Isuzu Double Cabin',
        nameFa: 'ایسوزو دو کابین',
        children: [
          {
            nameEn: 'Isuzu Double Cabin D Max',
            nameFa: 'ایسوزو دو کابین D MAX',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'XTRIM',
    nameFa: 'ایکستریم',
    children: [
      {
        nameEn: 'XTRIM Xtrim (EXEED) TXL',
        nameFa: 'ایکستریم اکستریم (اکسید) تی ایکس ال',
      },
      {
        nameEn: 'XTRIM Xtrim (EXEED) VX',
        nameFa: 'ایکستریم اکستریم (اکسید) وی ایکس',
      },
      {
        nameEn: 'XTRIM Xtrim (EXEED) LX',
        nameFa: 'ایکستریم اکستریم (اکسید) LX',
      },
    ],
  },
  {
    nameEn: 'inroads',
    nameFa: 'اینرودز',
    children: [
      {
        nameEn: 'inroads Van C35',
        nameFa: 'اینرودز ون C35',
      },
    ],
  },
  {
    nameEn: 'Iveco',
    nameFa: 'ایویکو',
    children: [
      {
        nameEn: 'Iveco Van',
        nameFa: 'ون ایویکو',
        children: [
          {
            nameEn: 'Iveco Van A36',
            nameFa: 'ون ایویکو A36',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'BAIC',
    nameFa: 'بایک',
    children: [
      {
        nameEn: 'BAIC EU5',
        nameFa: 'بایک ای یو 5',
      },
      {
        nameEn: 'BAIC Beijing X55',
        nameFa: 'بایک بیجینگ ایکس 55',
      },
      {
        nameEn: 'BAIC Sabrina',
        nameFa: 'بایک سابرینا',
        children: [
          {
            nameEn: 'BAIC Sabrina hatchback',
            nameFa: 'بایک سابرینا هاچبک',
          },
        ],
      },
      {
        nameEn: 'BAIC Sabrina-ir',
        nameFa: 'بایک سابرینا مونتاژ',
        children: [
          {
            nameEn: 'BAIC Sabrina-ir hatchback',
            nameFa: 'بایک سابرینا مونتاژ هاچبک',
          },
        ],
      },
      {
        nameEn: 'BAIC Senova',
        nameFa: 'بایک سنوا',
      },
      {
        nameEn: 'BAIC U5 PLUS',
        nameFa: 'بایک یو 5 پلاس',
      },
      {
        nameEn: 'BAIC Beijing X7',
        nameFa: 'بایک Beijing X7',
      },
      {
        nameEn: 'BAIC X25',
        nameFa: 'بایک X25',
        children: [
          {
            nameEn: 'BAIC X25 Automatic',
            nameFa: 'بایک X25 اتوماتیک',
          },
          {
            nameEn: 'BAIC X25 Manual',
            nameFa: 'بایک X25 دنده ای',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Brilliance',
    nameFa: 'برلیانس',
    children: [
      {
        nameEn: 'Brilliance C3',
        nameFa: 'برلیانس کراس',
        children: [
          {
            nameEn: 'Brilliance C3 automatic-1500cc',
            nameFa: 'برلیانس کراس اتوماتیک 1500cc',
          },
          {
            nameEn: 'Brilliance C3 automatic-1650cc',
            nameFa: 'برلیانس کراس اتوماتیک 1650cc',
          },
        ],
      },
      {
        nameEn: 'Brilliance H220',
        nameFa: 'برلیانس H220',
        children: [
          {
            nameEn: 'Brilliance H220 automatic',
            nameFa: 'برلیانس H220 اتوماتیک',
          },
          {
            nameEn: 'Brilliance H220 manual',
            nameFa: 'برلیانس H220 دنده ای',
          },
        ],
      },
      {
        nameEn: 'Brilliance H230',
        nameFa: 'برلیانس H230',
        children: [
          {
            nameEn: 'Brilliance H230 automatic',
            nameFa: 'برلیانس H230 اتوماتیک',
          },
          {
            nameEn: 'Brilliance H230 manual',
            nameFa: 'برلیانس H230 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Brilliance H320',
        nameFa: 'برلیانس H320',
        children: [
          {
            nameEn: 'Brilliance H320 automatic-1500cc',
            nameFa: 'برلیانس H320 اتوماتیک 1500cc',
          },
          {
            nameEn: 'Brilliance H320 automatic-1650cc',
            nameFa: 'برلیانس H320 اتوماتیک 1650cc',
          },
          {
            nameEn: 'Brilliance H320 manual-1500cc',
            nameFa: 'برلیانس H320 دنده‌ای 1500cc',
          },
          {
            nameEn: 'Brilliance H320 manual-1650cc',
            nameFa: 'برلیانس H320 دنده‌ای 1650cc',
          },
        ],
      },
      {
        nameEn: 'Brilliance H330',
        nameFa: 'برلیانس H330',
        children: [
          {
            nameEn: 'Brilliance H330 automatic-1500cc',
            nameFa: 'برلیانس H330 اتوماتیک 1500cc',
          },
          {
            nameEn: 'Brilliance H330 automatic-1650cc',
            nameFa: 'برلیانس H330 اتوماتیک 1650cc',
          },
          {
            nameEn: 'Brilliance H330 manual-1500cc',
            nameFa: 'برلیانس H330 دنده‌ای 1500cc',
          },
          {
            nameEn: 'Brilliance H330 manual-1650cc',
            nameFa: 'برلیانس H330 دنده‌ای 1650cc',
          },
        ],
      },
      {
        nameEn: 'Brilliance V5',
        nameFa: 'برلیانس V5',
      },
      {
        nameEn: 'Brilliance Van',
        nameFa: 'ون برلیانس',
        children: [
          {
            nameEn: 'Brilliance Van H2L',
            nameFa: 'ون برلیانس H2L',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Besturn',
    nameFa: 'بسترن',
    children: [
      {
        nameEn: 'Besturn B30',
        nameFa: 'بسترن B30',
      },
      {
        nameEn: 'Besturn B50',
        nameFa: 'بسترن B50',
      },
      {
        nameEn: 'Besturn B50F',
        nameFa: 'بسترن B50F',
      },
    ],
  },
  {
    nameEn: 'Bestune',
    nameFa: 'بستیون',
    children: [
      {
        nameEn: 'Bestune Nat',
        nameFa: 'بستیون Nat',
      },
      {
        nameEn: 'Bestune T77',
        nameFa: 'بستیون T77',
      },
      {
        nameEn: 'Bestune T99',
        nameFa: 'بستیون T99',
      },
    ],
  },
  {
    nameEn: 'Mercedes-Benz',
    nameFa: 'بنز',
    children: [
      {
        nameEn: 'Mercedes-Benz GLB 180',
        nameFa: 'بنز جی ال بی 180',
      },
      {
        nameEn: 'Mercedes-Benz CLA 180',
        nameFa: 'بنز سی ال ای 180',
      },
      {
        nameEn: 'Mercedes-Benz AMG EQE SUV',
        nameFa: 'بنز شاسی بلند AMG EQE SUV',
      },
      {
        nameEn: 'Mercedes-Benz A Class',
        nameFa: 'بنز کلاس A',
        children: [
          {
            nameEn: 'Mercedes-Benz A Class A150',
            nameFa: 'بنز کلاس A A150',
          },
          {
            nameEn: 'Mercedes-Benz A Class A170',
            nameFa: 'بنز کلاس A A170',
          },
          {
            nameEn: 'Mercedes-Benz A Class A200',
            nameFa: 'بنز کلاس A A200',
          },
          {
            nameEn: 'Mercedes-Benz A Class A200-turbo',
            nameFa: 'بنز کلاس A A200 توربو',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz B Class',
        nameFa: 'بنز کلاس B',
        children: [
          {
            nameEn: 'Mercedes-Benz B Class B200',
            nameFa: 'بنز کلاس B ‌‌B200',
          },
          {
            nameEn: 'Mercedes-Benz B Class B200-turbo',
            nameFa: 'بنز کلاس B B200 توربو',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz C Class',
        nameFa: 'بنز کلاس C',
        children: [
          {
            nameEn: 'Mercedes-Benz C Class C180',
            nameFa: 'بنز کلاس C C180',
          },
          {
            nameEn: 'Mercedes-Benz C Class C200',
            nameFa: 'بنز کلاس C C200',
          },
          {
            nameEn: 'Mercedes-Benz C Class C230',
            nameFa: 'بنز کلاس C C230',
          },
          {
            nameEn: 'Mercedes-Benz C Class C240-automatic',
            nameFa: 'بنز کلاس C C240 اتوماتیک',
          },
          {
            nameEn: 'Mercedes-Benz C Class C240-manual',
            nameFa: 'بنز کلاس C C240 دنده‌ای',
          },
          {
            nameEn: 'Mercedes-Benz C Class C250',
            nameFa: 'بنز کلاس C C250',
          },
          {
            nameEn: 'Mercedes-Benz C Class C280',
            nameFa: 'بنز کلاس C C280',
          },
          {
            nameEn: 'Mercedes-Benz C Class C300',
            nameFa: 'بنز کلاس C C300',
          },
          {
            nameEn: 'Mercedes-Benz C Class C350',
            nameFa: 'بنز کلاس C C350',
          },
          {
            nameEn: 'Mercedes-Benz C Class C200L',
            nameFa: 'مرسدس بنز C Class C200L',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz C Class Coupe',
        nameFa: 'بنز کلاس C کوپه',
        children: [
          {
            nameEn: 'Mercedes-Benz C Class Coupe C230',
            nameFa: 'بنز کلاس C کوپه C230',
          },
          {
            nameEn: 'Mercedes-Benz C Class Coupe C250',
            nameFa: 'بنز کلاس C کوپه C250',
          },
          {
            nameEn: 'Mercedes-Benz C Class Coupe C350',
            nameFa: 'بنز کلاس C کوپه C350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz CL Class',
        nameFa: 'بنز کلاس CL',
        children: [
          {
            nameEn: 'Mercedes-Benz CL Class CL500',
            nameFa: 'بنز کلاس CL CL500',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz CLA Class',
        nameFa: 'بنز کلاس CLA',
        children: [
          {
            nameEn: 'Mercedes-Benz CLA Class CLA45',
            nameFa: 'بنز کلاس CLA CLA45',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz CLK Class convertible',
        nameFa: 'بنز کلاس CLK کروک',
        children: [
          {
            nameEn: 'Mercedes-Benz CLK Class convertible CLK200',
            nameFa: 'بنز کلاس CLK کروک CLK200',
          },
          {
            nameEn: 'Mercedes-Benz CLK Class convertible CLK240',
            nameFa: 'بنز کلاس CLK کروک CLK240',
          },
          {
            nameEn: 'Mercedes-Benz CLK Class convertible CLK280',
            nameFa: 'بنز کلاس CLK کروک CLK280',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz CLK Class Coupe',
        nameFa: 'بنز کلاس CLK کوپه',
        children: [
          {
            nameEn: 'Mercedes-Benz CLK Class Coupe CLK200',
            nameFa: 'بنز کلاس CLK کوپه CLK200',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz CLS Class',
        nameFa: 'بنز کلاس CLS',
        children: [
          {
            nameEn: 'Mercedes-Benz CLS Class CLS350',
            nameFa: 'بنز کلاس CLS CLS350',
          },
          {
            nameEn: 'Mercedes-Benz CLS Class CLS500',
            nameFa: 'بنز کلاس CLS CLS500',
          },
          {
            nameEn: 'Mercedes-Benz CLS Class CLS550',
            nameFa: 'بنز کلاس CLS CLS550',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz E Class',
        nameFa: 'بنز کلاس E',
        children: [
          {
            nameEn: 'Mercedes-Benz E Class E190',
            nameFa: 'بنز کلاس E E190',
          },
          {
            nameEn: 'Mercedes-Benz E Class E200',
            nameFa: 'بنز کلاس E E200',
          },
          {
            nameEn: 'Mercedes-Benz E Class E220',
            nameFa: 'بنز کلاس E E220',
          },
          {
            nameEn: 'Mercedes-Benz E Class E230',
            nameFa: 'بنز کلاس E E230',
          },
          {
            nameEn: 'Mercedes-Benz E Class E240-automatic',
            nameFa: 'بنز کلاس E E240 اتوماتیک',
          },
          {
            nameEn: 'Mercedes-Benz E Class E240-manual',
            nameFa: 'بنز کلاس E E240 دنده‌ای',
          },
          {
            nameEn: 'Mercedes-Benz E Class E250',
            nameFa: 'بنز کلاس E E250',
          },
          {
            nameEn: 'Mercedes-Benz E Class E280',
            nameFa: 'بنز کلاس E E280',
          },
          {
            nameEn: 'Mercedes-Benz E Class E300',
            nameFa: 'بنز کلاس E E300',
          },
          {
            nameEn: 'Mercedes-Benz E Class E350',
            nameFa: 'بنز کلاس E E350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz E Class Convertible',
        nameFa: 'بنز کلاس E کروک',
        children: [
          {
            nameEn: 'Mercedes-Benz E Class Convertible E200',
            nameFa: 'بنز کلاس E کروک E200',
          },
          {
            nameEn: 'Mercedes-Benz E Class Convertible E250',
            nameFa: 'بنز کلاس E کروک E250',
          },
          {
            nameEn: 'Mercedes-Benz E Class Convertible E350',
            nameFa: 'بنز کلاس E کروک E350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz E Class Coupe',
        nameFa: 'بنز کلاس E کوپه',
        children: [
          {
            nameEn: 'Mercedes-Benz E Class Coupe E200',
            nameFa: 'بنز کلاس E کوپه E200',
          },
          {
            nameEn: 'Mercedes-Benz E Class Coupe E250',
            nameFa: 'بنز کلاس E کوپه E250',
          },
          {
            nameEn: 'Mercedes-Benz E Class Coupe E350',
            nameFa: 'بنز کلاس E کوپه E350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz E Class-ir',
        nameFa: 'بنز کلاس E مونتاژ',
        children: [
          {
            nameEn: 'Mercedes-Benz E Class-ir E200',
            nameFa: 'بنز کلاس E مونتاژ E200',
          },
          {
            nameEn: 'Mercedes-Benz E Class-ir E280',
            nameFa: 'بنز کلاس E مونتاژ E280',
          },
          {
            nameEn: 'Mercedes-Benz E Class-ir E350',
            nameFa: 'بنز کلاس E مونتاژ E350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz GLA Class',
        nameFa: 'بنز کلاس GLA',
        children: [
          {
            nameEn: 'Mercedes-Benz GLA Class GLA 180',
            nameFa: 'بنز کلاس GLA جی ال ای 180',
          },
          {
            nameEn: 'Mercedes-Benz GLA Class GLA250',
            nameFa: 'بنز کلاس GLA GLA250',
          },
          {
            nameEn: 'Mercedes-Benz GLA Class GLA45',
            nameFa: 'بنز کلاس GLA GLA45',
          },
          {
            nameEn: 'Mercedes-Benz GLA Class 200',
            nameFa: 'مرسدس بنز GLA Class 200',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz GLK Class',
        nameFa: 'بنز کلاس GLK',
        children: [
          {
            nameEn: 'Mercedes-Benz GLK Class GLK350',
            nameFa: 'بنز کلاس GLK GLK350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz ML Class',
        nameFa: 'بنز کلاس ML',
        children: [
          {
            nameEn: 'Mercedes-Benz ML Class ML350',
            nameFa: 'بنز کلاس ML ML350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz S Class',
        nameFa: 'بنز کلاس S',
        children: [
          {
            nameEn: 'Mercedes-Benz S Class S280',
            nameFa: 'بنز کلاس S S280',
          },
          {
            nameEn: 'Mercedes-Benz S Class S300',
            nameFa: 'بنز کلاس S S300',
          },
          {
            nameEn: 'Mercedes-Benz S Class S320',
            nameFa: 'بنز کلاس S S320',
          },
          {
            nameEn: 'Mercedes-Benz S Class S350',
            nameFa: 'بنز کلاس S S350',
          },
          {
            nameEn: 'Mercedes-Benz S Class S500',
            nameFa: 'بنز کلاس S S500',
          },
          {
            nameEn: 'Mercedes-Benz S Class SE',
            nameFa: 'بنز کلاس S SE',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz SL Class',
        nameFa: 'بنز کلاس SL',
        children: [
          {
            nameEn: 'Mercedes-Benz SL Class SL350',
            nameFa: 'بنز کلاس SL SL350',
          },
          {
            nameEn: 'Mercedes-Benz SL Class SL500',
            nameFa: 'بنز کلاس SL SL500',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz SLC Class',
        nameFa: 'بنز کلاس SLC',
      },
      {
        nameEn: 'Mercedes-Benz SLK Class',
        nameFa: 'بنز کلاس SLK',
        children: [
          {
            nameEn: 'Mercedes-Benz SLK Class SLK200',
            nameFa: 'بنز کلاس SLK SLK200',
          },
          {
            nameEn: 'Mercedes-Benz SLK Class SLK280',
            nameFa: 'بنز کلاس SLK SLK280',
          },
          {
            nameEn: 'Mercedes-Benz SLK Class SLK350',
            nameFa: 'بنز کلاس SLK SLK350',
          },
        ],
      },
      {
        nameEn: 'Mercedes-Benz Classic',
        nameFa: 'بنز کلاسیک',
      },
      {
        nameEn: 'Mercedes-Benz A180',
        nameFa: 'بنز A180',
      },
      {
        nameEn: 'Mercedes-Benz GLB 200',
        nameFa: 'مرسدس بنز GLB 200',
      },
      {
        nameEn: 'Mercedes-Benz Van',
        nameFa: 'ون بنز',
        children: [
          {
            nameEn: 'Mercedes-Benz Van Vito',
            nameFa: 'ون بنز ویتو',
          },
          {
            nameEn: 'Mercedes-Benz Van MB140',
            nameFa: 'ون بنز MB140',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Borgward',
    nameFa: 'بورگوارد',
    children: [
      {
        nameEn: 'Borgward BX6',
        nameFa: 'بورگوارد بی ایکس 6',
      },
      {
        nameEn: 'Borgward BX5',
        nameFa: 'بورگوارد BX5',
        children: [
          {
            nameEn: 'Borgward BX5 Ultimate',
            nameFa: 'بورگوارد BX5 التیمیت',
          },
        ],
      },
      {
        nameEn: 'Borgward BX7',
        nameFa: 'بورگوارد BX7',
        children: [
          {
            nameEn: 'Borgward BX7 Ultimate',
            nameFa: 'بورگوارد BX7 التیمیت',
          },
        ],
      },
      {
        nameEn: 'Borgward BX7TS',
        nameFa: 'بورگوارد BX7TS',
      },
    ],
  },
  {
    nameEn: 'BAC',
    nameFa: 'بی ای سی',
    children: [
      {
        nameEn: 'BAC X3 PRO',
        nameFa: 'بی ای سی ایکس 3 پرو',
      },
    ],
  },
  {
    nameEn: 'BMW',
    nameFa: 'بی‌ام‌و',
    children: [
      {
        nameEn: 'BMW 225i',
        nameFa: 'بی ام و 225i',
      },
      {
        nameEn: 'BMW 116i',
        nameFa: 'بی‌ام‌و 116 آی',
      },
      {
        nameEn: 'BMW 2002',
        nameFa: 'بی‌ام‌و 2002',
      },
      {
        nameEn: 'BMW 218i Grand Coupe',
        nameFa: 'بی‌ام‌و 218 آی گرند کوپه',
      },
      {
        nameEn: 'BMW 220i Grand Coupe',
        nameFa: 'بی‌ام‌و 220 آی گرند کوپه',
      },
      {
        nameEn: 'BMW 318i',
        nameFa: 'بی‌ام‌و 318 آی نسل هفتم',
      },
      {
        nameEn: 'BMW X1 sDrive 20i',
        nameFa: 'بی‌ام‌و ایکس 1 اس درایو 20 آی',
      },
      {
        nameEn: 'BMW X2 sDrive 18i',
        nameFa: 'بی‌ام‌و ایکس 2 اس درایو 18 آی',
      },
      {
        nameEn: 'BMW 1 Series Convertible',
        nameFa: 'بی‌ام‌و سری 1 کروک',
        children: [
          {
            nameEn: 'BMW 1 Series Convertible 120i',
            nameFa: 'بی‌ام‌و سری 1 کروک 120i',
          },
          {
            nameEn: 'BMW 1 Series Convertible 125i',
            nameFa: 'بی‌ام‌و سری 1 کروک 125i',
          },
        ],
      },
      {
        nameEn: 'BMW 1 Series Coupe',
        nameFa: 'بی‌ام‌و سری 1 کوپه',
      },
      {
        nameEn: 'BMW 1 Series Hatchback',
        nameFa: 'بی‌ام‌و سری 1 هاچبک',
        children: [
          {
            nameEn: 'BMW 1 Series Hatchback 118i',
            nameFa: 'بی‌ام‌و سری 1 هاچبک 118i',
          },
          {
            nameEn: 'BMW 1 Series Hatchback 120i',
            nameFa: 'بی‌ام‌و سری 1 هاچبک 120i',
          },
          {
            nameEn: 'BMW 1 Series Hatchback 125i',
            nameFa: 'بی‌ام‌و سری 1 هاچبک 125i',
          },
        ],
      },
      {
        nameEn: 'BMW 2 Series Activetourer',
        nameFa: 'بی‌ام‌و سری 2 اکتیوتور',
        children: [
          {
            nameEn: 'BMW 2 Series Activetourer 218i',
            nameFa: 'بی‌ام‌و سری 2 اکتیوتور 218i',
          },
        ],
      },
      {
        nameEn: 'BMW 2 Series Convertible',
        nameFa: 'بی‌ام‌و سری 2 کروک',
        children: [
          {
            nameEn: 'BMW 2 Series Convertible 220i',
            nameFa: 'بی‌ام‌و سری 2 کروک 220i',
          },
          {
            nameEn: 'BMW 2 Series Convertible 230i',
            nameFa: 'بی‌ام‌و سری 2 کروک 230i',
          },
        ],
      },
      {
        nameEn: 'BMW 2 Series Coupe',
        nameFa: 'بی‌ام‌و سری 2 کوپه',
        children: [
          {
            nameEn: 'BMW 2 Series Coupe 220i',
            nameFa: 'بی‌ام‌و سری 2 کوپه 220i',
          },
          {
            nameEn: 'BMW 2 Series Coupe 230i',
            nameFa: 'بی‌ام‌و سری 2 کوپه 230i',
          },
        ],
      },
      {
        nameEn: 'BMW 3 Series Sedan',
        nameFa: 'بی‌ام‌و سری 3 سدان',
        children: [
          {
            nameEn: 'BMW 3 Series Sedan 316i',
            nameFa: 'بی‌ام‌و سری 3 سدان 316i',
          },
          {
            nameEn: 'BMW 3 Series Sedan 318i-automatic',
            nameFa: 'بی‌ام‌و سری 3 سدان 318i اتوماتیک',
          },
          {
            nameEn: 'BMW 3 Series Sedan 318i-manual',
            nameFa: 'بی‌ام‌و سری 3 سدان 318i دنده‌ای',
          },
          {
            nameEn: 'BMW 3 Series Sedan 320i',
            nameFa: 'بی‌ام‌و سری 3 سدان 320i',
          },
          {
            nameEn: 'BMW 3 Series Sedan 325i',
            nameFa: 'بی‌ام‌و سری 3 سدان 325i',
          },
          {
            nameEn: 'BMW 3 Series Sedan 328i',
            nameFa: 'بی‌ام‌و سری 3 سدان 328i',
          },
          {
            nameEn: 'BMW 3 Series Sedan 330i',
            nameFa: 'بی‌ام‌و سری 3 سدان 330i',
          },
        ],
      },
      {
        nameEn: 'BMW 3 Series Convertible',
        nameFa: 'بی‌ام‌و سری 3 کروک',
        children: [
          {
            nameEn: 'BMW 3 Series Convertible 320i',
            nameFa: 'بی‌ام‌و سری 3 کروک 320i',
          },
          {
            nameEn: 'BMW 3 Series Convertible 325i',
            nameFa: 'بی‌ام‌و سری 3 کروک 325i',
          },
          {
            nameEn: 'BMW 3 Series Convertible 330i',
            nameFa: 'بی‌ام‌و سری 3 کروک 330i',
          },
          {
            nameEn: 'BMW 3 Series Convertible 335i',
            nameFa: 'بی‌ام‌و سری 3 کروک 335i',
          },
        ],
      },
      {
        nameEn: 'BMW 3 Series Coupe',
        nameFa: 'بی‌ام‌و سری 3 کوپه',
        children: [
          {
            nameEn: 'BMW 3 Series Coupe 320i',
            nameFa: 'بی‌ام‌و سری 3 کوپه 320i',
          },
          {
            nameEn: 'BMW 3 Series Coupe 325i',
            nameFa: 'بی‌ام‌و سری 3 کوپه 325i',
          },
          {
            nameEn: 'BMW 3 Series Coupe 330i',
            nameFa: 'بی‌ام‌و سری 3 کوپه 330i',
          },
          {
            nameEn: 'BMW 3 Series Coupe 335i',
            nameFa: 'بی‌ام‌و سری 3 کوپه 335i',
          },
        ],
      },
      {
        nameEn: 'BMW 3 Series GT',
        nameFa: 'بی‌ام‌و سری 3 GT',
        children: [
          {
            nameEn: 'BMW 3 Series GT 328i',
            nameFa: 'بی‌ام‌و سری 3 GT 328i',
          },
        ],
      },
      {
        nameEn: 'BMW 4 Series Convertible',
        nameFa: 'بی‌ام‌و سری 4 کروک',
        children: [
          {
            nameEn: 'BMW 4 Series Convertible 428i',
            nameFa: 'بی‌ام‌و سری 4 کروک 428i',
          },
        ],
      },
      {
        nameEn: 'BMW 4 Series Coupe',
        nameFa: 'بی‌ام‌و سری 4 کوپه',
        children: [
          {
            nameEn: 'BMW 4 Series Coupe 420i',
            nameFa: 'بی‌ام‌و سری 4 کوپه 420i',
          },
          {
            nameEn: 'BMW 4 Series Coupe 428i',
            nameFa: 'بی‌ام‌و سری 4 کوپه 428i',
          },
        ],
      },
      {
        nameEn: 'BMW 4 Series Grancoupe',
        nameFa: 'بی‌ام‌و سری 4 گرن کوپه',
        children: [
          {
            nameEn: 'BMW 4 Series Grancoupe 420i',
            nameFa: 'بی‌ام‌و سری 4 گرن کوپه 420i',
          },
          {
            nameEn: 'BMW 4 Series Grancoupe 428i',
            nameFa: 'بی‌ام‌و سری 4 گرن کوپه 428i',
          },
        ],
      },
      {
        nameEn: 'BMW 5 Series Sedan',
        nameFa: 'بی‌ام‌و سری 5 سدان',
        children: [
          {
            nameEn: 'BMW 5 Series Sedan 518',
            nameFa: 'بی‌ام‌و سری 5 سدان 518',
          },
          {
            nameEn: 'BMW 5 Series Sedan 520i',
            nameFa: 'بی‌ام‌و سری 5 سدان 520i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 523i',
            nameFa: 'بی‌ام‌و سری 5 سدان 523i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 525i',
            nameFa: 'بی‌ام‌و سری 5 سدان 525i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 528i',
            nameFa: 'بی‌ام‌و سری 5 سدان 528i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 530i',
            nameFa: 'بی‌ام‌و سری 5 سدان 530i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 530xi',
            nameFa: 'بی‌ام‌و سری 5 سدان 530xi',
          },
          {
            nameEn: 'BMW 5 Series Sedan 535i',
            nameFa: 'بی‌ام‌و سری 5 سدان 535i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 540i',
            nameFa: 'بی‌ام‌و سری 5 سدان 540i',
          },
          {
            nameEn: 'BMW 5 Series Sedan 550i',
            nameFa: 'بی‌ام‌و سری 5 سدان 550i',
          },
        ],
      },
      {
        nameEn: 'BMW 5 Series GT',
        nameFa: 'بی‌ام‌و سری 5 GT',
        children: [
          {
            nameEn: 'BMW 5 Series GT 528i',
            nameFa: 'بی‌ام‌و سری 5 GT 528i',
          },
          {
            nameEn: 'BMW 5 Series GT 535i',
            nameFa: 'بی‌ام‌و سری 5 GT 535i',
          },
        ],
      },
      {
        nameEn: 'BMW 6 Series Convertible',
        nameFa: 'بی‌ام‌و سری 6 کروک',
        children: [
          {
            nameEn: 'BMW 6 Series Convertible 630i',
            nameFa: 'بی‌ام‌و سری 6 کروک 630i',
          },
          {
            nameEn: 'BMW 6 Series Convertible 650i',
            nameFa: 'بی‌ام‌و سری 6 کروک 650i',
          },
          {
            nameEn: 'BMW 6 Series Convertible M6',
            nameFa: 'بی‌ام‌و سری 6 کروک M6',
          },
        ],
      },
      {
        nameEn: 'BMW 6 Series Coupe',
        nameFa: 'بی‌ام‌و سری 6 کوپه',
        children: [
          {
            nameEn: 'BMW 6 Series Coupe 630i',
            nameFa: 'بی‌ام‌و سری 6 کوپه 630i',
          },
          {
            nameEn: 'BMW 6 Series Coupe 640i',
            nameFa: 'بی‌ام‌و سری 6 کوپه 640i',
          },
          {
            nameEn: 'BMW 6 Series Coupe 650i',
            nameFa: 'بی‌ام‌و سری 6 کوپه 650i',
          },
        ],
      },
      {
        nameEn: 'BMW 6 Series Grancoupe',
        nameFa: 'بی‌ام‌و سری 6 گرن کوپه',
        children: [
          {
            nameEn: 'BMW 6 Series Grancoupe 640i',
            nameFa: 'بی‌ام‌و سری 6 گرن کوپه 640i',
          },
          {
            nameEn: 'BMW 6 Series Grancoupe 650i',
            nameFa: 'بی‌ام‌و سری 6 گرن کوپه 650i',
          },
          {
            nameEn: 'BMW 6 Series Grancoupe M6',
            nameFa: 'بی‌ام‌و سری 6 گرن کوپه M6',
          },
        ],
      },
      {
        nameEn: 'BMW 7 Series',
        nameFa: 'بی‌ام‌و سری 7',
        children: [
          {
            nameEn: 'BMW 7 Series 730i',
            nameFa: 'بی‌ام‌و سری 7 730i',
          },
          {
            nameEn: 'BMW 7 Series 730li',
            nameFa: 'بی‌ام‌و سری 7 730li',
          },
          {
            nameEn: 'BMW 7 Series 740li',
            nameFa: 'بی‌ام‌و سری 7 740li',
          },
          {
            nameEn: 'BMW 7 Series 750li',
            nameFa: 'بی‌ام‌و سری 7 750li',
          },
        ],
      },
      {
        nameEn: 'BMW Classic',
        nameFa: 'بی‌ام‌و کلاسیک',
      },
      {
        nameEn: 'BMW i8',
        nameFa: 'بی‌ام‌و i8',
      },
      {
        nameEn: 'BMW X1',
        nameFa: 'بی‌ام‌و X1',
        children: [
          {
            nameEn: 'BMW X1 18i',
            nameFa: 'بی‌ام‌و X1 18i',
          },
          {
            nameEn: 'BMW X1 20i',
            nameFa: 'بی‌ام‌و X1 20i',
          },
          {
            nameEn: 'BMW X1 25i',
            nameFa: 'بی‌ام‌و X1 25i',
          },
          {
            nameEn: 'BMW X1 28i',
            nameFa: 'بی‌ام‌و X1 28i',
          },
        ],
      },
      {
        nameEn: 'BMW X3',
        nameFa: 'بی‌ام‌و X3',
        children: [
          {
            nameEn: 'BMW X3 25i',
            nameFa: 'بی‌ام‌و X3 25i',
          },
          {
            nameEn: 'BMW X3 28i',
            nameFa: 'بی‌ام‌و X3 28i',
          },
          {
            nameEn: 'BMW X3 30i',
            nameFa: 'بی‌ام‌و X3 30i',
          },
          {
            nameEn: 'BMW X3 35i',
            nameFa: 'بی‌ام‌و X3 35i',
          },
        ],
      },
      {
        nameEn: 'BMW X4',
        nameFa: 'بی‌ام‌و X4',
        children: [
          {
            nameEn: 'BMW X4 28i',
            nameFa: 'بی‌ام‌و X4 28i',
          },
        ],
      },
      {
        nameEn: 'BMW X5',
        nameFa: 'بی‌ام‌و X5',
        children: [
          {
            nameEn: 'BMW X5 50i',
            nameFa: 'بی‌ام‌و X5 50i',
          },
        ],
      },
      {
        nameEn: 'BMW X6',
        nameFa: 'بی‌ام‌و X6',
        children: [
          {
            nameEn: 'BMW X6 35i',
            nameFa: 'بی‌ام‌و X6 35i',
          },
          {
            nameEn: 'BMW X6 50i',
            nameFa: 'بی‌ام‌و X6 50i',
          },
        ],
      },
      {
        nameEn: 'BMW Z3',
        nameFa: 'بی‌ام‌و z3',
      },
      {
        nameEn: 'BMW Z4',
        nameFa: 'بی‌ام‌و Z4',
        children: [
          {
            nameEn: 'BMW Z4 20i',
            nameFa: 'بی‌ام‌و Z4 20i',
          },
          {
            nameEn: 'BMW Z4 23i',
            nameFa: 'بی‌ام‌و Z4 23i',
          },
          {
            nameEn: 'BMW Z4 28i',
            nameFa: 'بی‌ام‌و Z4 28i',
          },
          {
            nameEn: 'BMW Z4 30i',
            nameFa: 'بی‌ام‌و Z4 30i',
          },
          {
            nameEn: 'BMW Z4 35i',
            nameFa: 'بی‌ام‌و Z4 35i',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'BISU',
    nameFa: 'بیسو',
    children: [
      {
        nameEn: 'BISU T3',
        nameFa: 'بیسو T3',
      },
      {
        nameEn: 'BISU T5',
        nameFa: 'بیسو T5',
      },
    ],
  },
  {
    nameEn: 'BYD',
    nameFa: 'بی‌‌وای‌دی',
    children: [
      {
        nameEn: 'BYD SONG PLUS',
        nameFa: 'بی‌‌وای‌دی سانگ پلاس',
      },
      {
        nameEn: 'BYD F3',
        nameFa: 'بی‌‌وای‌دی F3',
      },
      {
        nameEn: 'BYD S6',
        nameFa: 'بی‌‌وای‌دی S6',
      },
      {
        nameEn: 'BYD S7',
        nameFa: 'بی‌‌وای‌دی S7',
      },
    ],
  },
  {
    nameEn: 'Buick',
    nameFa: 'بیوک',
    children: [
      {
        nameEn: 'Buick B2',
        nameFa: 'بیوک B2',
      },
      {
        nameEn: 'Buick B3',
        nameFa: 'بیوک B3',
      },
      {
        nameEn: 'Buick B3-ir',
        nameFa: 'بیوک B3 مونتاژ',
      },
    ],
  },
  {
    nameEn: 'PARS KHODRO',
    nameFa: 'پارس خودرو',
    children: [
      {
        nameEn: 'PARS KHODRO P90',
        nameFa: 'پارس خودرو کادیلا پی 90',
      },
    ],
  },
  {
    nameEn: 'Pazhan',
    nameFa: 'پاژن',
    children: [
      {
        nameEn: 'Pazhan 2 door',
        nameFa: 'پاژن 2 در',
      },
      {
        nameEn: 'Pazhan 4 door',
        nameFa: 'پاژن 4 در',
        children: [
          {
            nameEn: 'Pazhan 4 door 4 cylinder-4 door',
            nameFa: 'پاژن 4 در 4 سیلندر',
          },
          {
            nameEn: 'Pazhan 4 door 6 cylinder-4 door',
            nameFa: 'پاژن 4 در 6 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Pazhan Herour',
        nameFa: 'پاژن هرور',
      },
    ],
  },
  {
    nameEn: 'Pride',
    nameFa: 'پراید',
    children: [
      {
        nameEn: 'Pride 111',
        nameFa: 'پراید 111',
        children: [
          {
            nameEn: 'Pride 111 EX',
            nameFa: 'پراید 111 EX',
          },
          {
            nameEn: 'Pride 111 SE',
            nameFa: 'پراید 111 SE',
          },
          {
            nameEn: 'Pride 111 SL',
            nameFa: 'پراید 111 SL',
          },
          {
            nameEn: 'Pride 111 SX',
            nameFa: 'پراید 111 SX',
          },
        ],
      },
      {
        nameEn: 'Pride 131',
        nameFa: 'پراید 131',
        children: [
          {
            nameEn: 'Pride 131 Bi-fuel',
            nameFa: 'پراید 131 دوگانه سوز',
          },
          {
            nameEn: 'Pride 131 EX',
            nameFa: 'پراید 131 EX',
          },
          {
            nameEn: 'Pride 131 LE',
            nameFa: 'پراید 131 LE',
          },
          {
            nameEn: 'Pride 131 SE',
            nameFa: 'پراید 131 SE',
          },
          {
            nameEn: 'Pride 131 SL',
            nameFa: 'پراید 131 SL',
          },
          {
            nameEn: 'Pride 131 SX',
            nameFa: 'پراید 131 SX',
          },
          {
            nameEn: 'Pride 131 TL',
            nameFa: 'پراید 131 TL',
          },
        ],
      },
      {
        nameEn: 'Pride 132',
        nameFa: 'پراید 132',
        children: [
          {
            nameEn: 'Pride 132 Bi-fuel',
            nameFa: 'پراید 132 دوگانه سوز',
          },
          {
            nameEn: 'Pride 132 basic',
            nameFa: 'پراید 132 ساده',
          },
          {
            nameEn: 'Pride 132 EX',
            nameFa: 'پراید 132 EX',
          },
          {
            nameEn: 'Pride 132 LE',
            nameFa: 'پراید 132 LE',
          },
          {
            nameEn: 'Pride 132 SE',
            nameFa: 'پراید 132 SE',
          },
          {
            nameEn: 'Pride 132 SL',
            nameFa: 'پراید 132 SL',
          },
          {
            nameEn: 'Pride 132 SX',
            nameFa: 'پراید 132 SX',
          },
          {
            nameEn: 'Pride 132 TL',
            nameFa: 'پراید 132 TL',
          },
        ],
      },
      {
        nameEn: 'Pride 141',
        nameFa: 'پراید 141',
        children: [
          {
            nameEn: 'Pride 141 Bi-fuel',
            nameFa: 'پراید 141 دوگانه سوز',
          },
          {
            nameEn: 'Pride 141 basic',
            nameFa: 'پراید 141 ساده',
          },
          {
            nameEn: 'Pride 141 DLXI',
            nameFa: 'پراید 141 DLXI',
          },
          {
            nameEn: 'Pride 141 EX',
            nameFa: 'پراید 141 EX',
          },
          {
            nameEn: 'Pride 141 i',
            nameFa: 'پراید 141 i',
          },
          {
            nameEn: 'Pride 141 LE',
            nameFa: 'پراید 141 LE',
          },
          {
            nameEn: 'Pride 141 SE',
            nameFa: 'پراید 141 SE',
          },
          {
            nameEn: 'Pride 141 SL',
            nameFa: 'پراید 141 SL',
          },
          {
            nameEn: 'Pride 141 SX',
            nameFa: 'پراید 141 SX',
          },
        ],
      },
      {
        nameEn: 'Pride Automatic',
        nameFa: 'پراید اتوماتیک',
      },
      {
        nameEn: 'Pride Station',
        nameFa: 'پراید سفری',
      },
      {
        nameEn: 'Pride Sedan',
        nameFa: 'پراید صندوق‌دار',
        children: [
          {
            nameEn: 'Pride Sedan petrol',
            nameFa: 'پراید صندوق‌دار بنزینی',
          },
          {
            nameEn: 'Pride Sedan CNG',
            nameFa: 'پراید صندوق‌دار CNG',
          },
          {
            nameEn: 'Pride Sedan LPG',
            nameFa: 'پراید صندوق‌دار LPG',
          },
        ],
      },
      {
        nameEn: 'Pride Hatchback',
        nameFa: 'پراید هاچبک',
      },
      {
        nameEn: 'Pride Saba GLXI',
        nameFa: 'پراید Saba GLXI',
      },
      {
        nameEn: 'Pride Pickup',
        nameFa: 'وانت پراید 151',
        children: [
          {
            nameEn: 'Pride Pickup Plus',
            nameFa: 'وانت پراید 151 پلاس',
          },
          {
            nameEn: 'Pride Pickup 151 Bi-fuel',
            nameFa: 'وانت پراید 151 دوگانه سوز',
          },
          {
            nameEn: 'Pride Pickup 151 SE',
            nameFa: 'وانت پراید 151 SE',
          },
          {
            nameEn: 'Pride Pickup 151 SL',
            nameFa: 'وانت پراید 151 SL',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Proton',
    nameFa: 'پروتون',
    children: [
      {
        nameEn: 'Proton Impian',
        nameFa: 'پروتون ایمپین',
      },
      {
        nameEn: 'Proton Gen-2',
        nameFa: 'پروتون جن تو',
        children: [
          {
            nameEn: 'Proton Gen-2 automatic',
            nameFa: 'پروتون جن تو اتوماتیک',
          },
          {
            nameEn: 'Proton Gen-2 manual',
            nameFa: 'پروتون جن تو دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Proton Viera',
        nameFa: 'پروتون ویرا',
        children: [
          {
            nameEn: 'Proton Viera automatic',
            nameFa: 'پروتون ویرا اتوماتیک',
          },
          {
            nameEn: 'Proton Viera manual',
            nameFa: 'پروتون ویرا دنده‌ای',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Peugeot',
    nameFa: 'پژو',
    children: [
      {
        nameEn: 'Peugeot 2008',
        nameFa: 'پژو 2008',
      },
      {
        nameEn: 'Peugeot 205',
        nameFa: 'پژو 205',
      },
      {
        nameEn: 'Peugeot 206',
        nameFa: 'پژو 206',
        children: [
          {
            nameEn: 'Peugeot 206 1',
            nameFa: 'پژو 206 تیپ ۱',
          },
          {
            nameEn: 'Peugeot 206 2',
            nameFa: 'پژو 206 تیپ ۲',
          },
          {
            nameEn: 'Peugeot 206 3',
            nameFa: 'پژو 206 تیپ ۳',
          },
          {
            nameEn: 'Peugeot 206 3P',
            nameFa: 'پژو 206 تیپ ۳ پانوراما',
          },
          {
            nameEn: 'Peugeot 206 4',
            nameFa: 'پژو 206 تیپ ۴',
          },
          {
            nameEn: 'Peugeot 206 5',
            nameFa: 'پژو 206 تیپ ۵',
          },
          {
            nameEn: 'Peugeot 206 6',
            nameFa: 'پژو 206 تیپ ۶',
          },
        ],
      },
      {
        nameEn: 'Peugeot 206 SD',
        nameFa: 'پژو 206 SD',
        children: [
          {
            nameEn: 'Peugeot 206 SD V1',
            nameFa: 'پژو 206 SD V1',
          },
          {
            nameEn: 'Peugeot 206 SD V10',
            nameFa: 'پژو 206 SD V10',
          },
          {
            nameEn: 'Peugeot 206 SD V19',
            nameFa: 'پژو 206 SD V19',
          },
          {
            nameEn: 'Peugeot 206 SD V2',
            nameFa: 'پژو 206 SD V2',
          },
          {
            nameEn: 'Peugeot 206 SD V20',
            nameFa: 'پژو 206 SD V20',
          },
          {
            nameEn: 'Peugeot 206 SD V6',
            nameFa: 'پژو 206 SD V6',
          },
          {
            nameEn: 'Peugeot 206 SD V8',
            nameFa: 'پژو 206 SD V8',
          },
          {
            nameEn: 'Peugeot 206 SD V9',
            nameFa: 'پژو 206 SD V9',
          },
        ],
      },
      {
        nameEn: 'Peugeot 207i',
        nameFa: 'پژو 207i',
        children: [
          {
            nameEn: 'Peugeot 207i automatic',
            nameFa: 'پژو 207i اتوماتیک',
          },
          {
            nameEn: 'Peugeot 207i automatic MC',
            nameFa: 'پژو 207i اتوماتیک MC',
          },
          {
            nameEn: 'Peugeot 207i Automatic TU5P',
            nameFa: 'پژو 207i اتوماتیک TU5P',
          },
          {
            nameEn: 'Peugeot 207i Automatic P',
            nameFa: 'پژو 207i پانوراما اتوماتیک',
          },
          {
            nameEn: 'Peugeot 207i Automatic P TU5P',
            nameFa: 'پژو 207i پانوراما اتوماتیک TU5P',
          },
          {
            nameEn: 'Peugeot 207i Manual P',
            nameFa: 'پژو 207i پانوراما دنده‌ای',
          },
          {
            nameEn: 'Peugeot 207i manual',
            nameFa: 'پژو 207i دنده‌ای',
          },
          {
            nameEn: 'Peugeot 207i Manual TU3',
            nameFa: 'پژو 207i دنده‌ای TU3',
          },
        ],
      },
      {
        nameEn: 'Peugeot 207i SD',
        nameFa: 'پژو 207i SD',
        children: [
          {
            nameEn: 'Peugeot 207i SD automatic',
            nameFa: 'پژو 207i SD اتوماتیک',
          },
          {
            nameEn: 'Peugeot 207i SD manual',
            nameFa: 'پژو 207i SD دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Peugeot 301',
        nameFa: 'پژو 301',
      },
      {
        nameEn: 'Peugeot 404',
        nameFa: 'پژو 404',
      },
      {
        nameEn: 'Peugeot 405',
        nameFa: 'پژو 405',
        children: [
          {
            nameEn: 'Peugeot 405 station',
            nameFa: 'پژو 405 استیشن',
          },
          {
            nameEn: 'Peugeot 405 GLX-TU5-Petrol',
            nameFa: 'پژو 405 بنزینی GLX - TU5',
          },
          {
            nameEn: 'Peugeot 405 GL',
            nameFa: 'پژو 405 جی ال (GL)',
          },
          {
            nameEn: 'Peugeot 405 GLi',
            nameFa: 'پژو 405 جی ال آی (GLi)',
          },
          {
            nameEn: 'Peugeot 405 GLX',
            nameFa: 'پژو 405 جی ال ایکس (GLX)',
          },
          {
            nameEn: 'Peugeot 405 GLX-TU5-Bi-fuel',
            nameFa: 'پژو 405 دوگانه سوز GLX - TU5',
          },
          {
            nameEn: 'Peugeot 405 GL-Bi-fuel(CNG)',
            nameFa: 'پژو 405 GL - دوگانه سوز CNG',
          },
          {
            nameEn: 'Peugeot 405 GL-Bi-fuel(LPG)',
            nameFa: 'پژو 405 GL - دوگانه سوز LPG',
          },
          {
            nameEn: 'Peugeot 405 GL-petrol',
            nameFa: 'پژو 405 GL بنزینی',
          },
          {
            nameEn: 'Peugeot 405 GLi-Bi-fuel(CNG)',
            nameFa: 'پژو 405 GLi - دوگانه سوز CNG',
          },
          {
            nameEn: 'Peugeot 405 GLi-Bi-fuel(LPG)',
            nameFa: 'پژو 405 GLi - دوگانه سوز LPG',
          },
          {
            nameEn: 'Peugeot 405 GLi-petrol',
            nameFa: 'پژو 405 GLi بنزینی',
          },
          {
            nameEn: 'Peugeot 405 GLX-Bi-fuel(CNG)',
            nameFa: 'پژو 405 GLX - دوگانه سوز CNG',
          },
          {
            nameEn: 'Peugeot 405 GLX-Bi-fuel(LPG)',
            nameFa: 'پژو 405 GLX - دوگانه سوز LPG',
          },
          {
            nameEn: 'Peugeot 405 GLX-petrol',
            nameFa: 'پژو 405 GLX بنزینی',
          },
          {
            nameEn: 'Peugeot 405 GLX-TU5',
            nameFa: 'پژو 405 GLX موتور 1600',
          },
          {
            nameEn: 'Peugeot 405 SLX-Bi-fuel',
            nameFa: 'پژو 405 SLX دوگانه سوز',
          },
          {
            nameEn: 'Peugeot 405 SLX-1800',
            nameFa: 'پژو 405 SLX موتور 1800',
          },
          {
            nameEn: 'Peugeot 405 SLX',
            nameFa: 'پژو 405 SLX موتورTU5',
          },
        ],
      },
      {
        nameEn: 'Peugeot 406',
        nameFa: 'پژو 406',
      },
      {
        nameEn: 'Peugeot 407',
        nameFa: 'پژو 407',
      },
      {
        nameEn: 'Peugeot 504',
        nameFa: 'پژو 504',
      },
      {
        nameEn: 'Peugeot 508',
        nameFa: 'پژو 508',
        children: [
          {
            nameEn: 'Peugeot 508 GT',
            nameFa: 'پژو 508 GT',
          },
        ],
      },
      {
        nameEn: 'Peugeot RD',
        nameFa: 'پژو آر دی (RD)',
        children: [
          {
            nameEn: 'Peugeot RD petrol',
            nameFa: 'پژو آر دی (RD) بنزینی',
          },
          {
            nameEn: 'Peugeot RD Bi-fuel(CNG)',
            nameFa: 'پژو آر دی (RD) دوگانه سوز CNG',
          },
          {
            nameEn: 'Peugeot RD Bi-fuel(LPG)',
            nameFa: 'پژو آر دی (RD) دوگانه سوز LPG',
          },
        ],
      },
      {
        nameEn: 'Peugeot RDI',
        nameFa: 'پژو آر دی آی (RDi)',
        children: [
          {
            nameEn: 'Peugeot RDI petrol',
            nameFa: 'پژو آر دی آی (RDi) بنزینی',
          },
        ],
      },
      {
        nameEn: 'Peugeot Pars',
        nameFa: 'پژو پارس',
        children: [
          {
            nameEn: 'Peugeot Pars automatic-TU5',
            nameFa: 'پژو پارس اتوماتیک TU5',
          },
          {
            nameEn: 'Peugeot Pars Bi-fuel',
            nameFa: 'پژو پارس دوگانه سوز',
          },
          {
            nameEn: 'Peugeot Pars basic',
            nameFa: 'پژو پارس ساده',
          },
          {
            nameEn: 'Peugeot Pars latest',
            nameFa: 'پژو پارس سال',
          },
          {
            nameEn: 'Peugeot Pars XU7P',
            nameFa: 'پژو پارس موتور جدید XU7P',
          },
          {
            nameEn: 'Peugeot Pars XU7P-ELX',
            nameFa: 'پژو پارس موتور جدید XU7P (سفارشی)',
          },
          {
            nameEn: 'Peugeot Pars ELX',
            nameFa: 'پژو پارس ELX',
          },
          {
            nameEn: 'Peugeot Pars ELX-TU5',
            nameFa: 'پژو پارس ELX (سفارشی) TU5',
          },
          {
            nameEn: 'Peugeot Pars ELX XUM',
            nameFa: 'پژو پارس ELX XUM',
          },
          {
            nameEn: 'Peugeot Pars LX-TU5',
            nameFa: 'پژو پارس LX TU5',
          },
          {
            nameEn: 'Peugeot Pars XU7',
            nameFa: 'پژو پارس XU7',
          },
        ],
      },
      {
        nameEn: 'Peugeot Limousine',
        nameFa: 'پژو پارس لیموزین',
      },
      {
        nameEn: 'Peugeot Roa',
        nameFa: 'پژو روآ (ROA)',
        children: [
          {
            nameEn: 'Peugeot Roa Petrol',
            nameFa: 'پژو روآ (ROA) بنزینی',
          },
          {
            nameEn: 'Peugeot Roa Bi-fuel',
            nameFa: 'پژو روآ (ROA) دوگانه سوز',
          },
        ],
      },
      {
        nameEn: 'Peugeot Roa Sal',
        nameFa: 'پژو روآ (ROA) سال',
        children: [
          {
            nameEn: 'Peugeot Roa Sal petrol',
            nameFa: 'پژو روآ (ROA) سال بنزینی',
          },
          {
            nameEn: 'Peugeot Roa Sal Bi-fuel',
            nameFa: 'پژو روآ (ROA) سال دوگانه سوز',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Porsche',
    nameFa: 'پورشه',
    children: [
      {
        nameEn: 'Porsche 911',
        nameFa: 'پورشه 911',
        children: [
          {
            nameEn: 'Porsche 911 Carrera 4',
            nameFa: 'پورشه 911 کررا 4',
          },
          {
            nameEn: 'Porsche 911 Carrera S',
            nameFa: 'پورشه 911 کررا s',
          },
        ],
      },
      {
        nameEn: 'Porsche Boxster',
        nameFa: 'پورشه باکستر',
        children: [
          {
            nameEn: 'Porsche Boxster 718',
            nameFa: 'پورشه باکستر 718',
          },
          {
            nameEn: 'Porsche Boxster 718 S',
            nameFa: 'پورشه باکستر 718 S',
          },
          {
            nameEn: 'Porsche Boxster V6',
            nameFa: 'پورشه باکستر V6',
          },
          {
            nameEn: 'Porsche Boxster V6 S',
            nameFa: 'پورشه باکستر V6 S',
          },
        ],
      },
      {
        nameEn: 'Porsche Panamera',
        nameFa: 'پورشه پانامرا',
        children: [
          {
            nameEn: 'Porsche Panamera 4S',
            nameFa: 'پورشه پانامرا 4S',
          },
          {
            nameEn: 'Porsche Panamera 4S turbo',
            nameFa: 'پورشه پانامرا 4S توربو',
          },
          {
            nameEn: 'Porsche Panamera V6',
            nameFa: 'پورشه پانامرا V6',
          },
        ],
      },
      {
        nameEn: 'Porsche Cayenne',
        nameFa: 'پورشه کاین',
        children: [
          {
            nameEn: 'Porsche Cayenne GTS',
            nameFa: 'پورشه کاین GTS',
          },
          {
            nameEn: 'Porsche Cayenne S',
            nameFa: 'پورشه کاین S',
          },
          {
            nameEn: 'Porsche Cayenne S turbo',
            nameFa: 'پورشه کاین S توربو',
          },
          {
            nameEn: 'Porsche Cayenne V6',
            nameFa: 'پورشه کاین V6',
          },
        ],
      },
      {
        nameEn: 'Porsche Cayman',
        nameFa: 'پورشه کیمن',
        children: [
          {
            nameEn: 'Porsche Cayman S',
            nameFa: 'پورشه کیمن S',
          },
        ],
      },
      {
        nameEn: 'Porsche Macan',
        nameFa: 'پورشه ماکان',
      },
    ],
  },
  {
    nameEn: 'Pontiac',
    nameFa: 'پونتیاک',
    children: [
      {
        nameEn: 'Pontiac Parisienne',
        nameFa: 'پونتیاک پاریزین',
      },
      {
        nameEn: 'Pontiac Grandprix',
        nameFa: 'پونتیاک گرند پریکس',
      },
    ],
  },
  {
    nameEn: 'Paykan',
    nameFa: 'پیکان',
    children: [
      {
        nameEn: 'Paykan Bi-fuel(CNG)',
        nameFa: 'پیکان دوگانه سوز CNG',
      },
      {
        nameEn: 'Paykan Bi-fuel(LPG)',
        nameFa: 'پیکان دوگانه سوز LPG',
      },
      {
        nameEn: 'Paykan Petrol',
        nameFa: 'پیکان سواری',
      },
      {
        nameEn: 'Paykan Pickup',
        nameFa: 'پیکان وانت',
        children: [
          {
            nameEn: 'Paykan Pickup Petrol',
            nameFa: 'پیکان وانت بنزینی',
          },
          {
            nameEn: 'Paykan Pickup CNG',
            nameFa: 'پیکان وانت CNG',
          },
          {
            nameEn: 'Paykan Pickup LPG',
            nameFa: 'پیکان وانت LPG',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Tara',
    nameFa: 'تارا',
    children: [
      {
        nameEn: 'Tara Automatic',
        nameFa: 'تارا اتوماتیک',
      },
      {
        nameEn: 'Tara tara EV',
        nameFa: 'تارا تارا برقی',
      },
      {
        nameEn: 'Tara Manual',
        nameFa: 'تارا دنده‌ای',
      },
      {
        nameEn: 'Tara V3',
        nameFa: 'تارا وی 3',
      },
      {
        nameEn: 'Tara v4  LX',
        nameFa: 'تارا وی 4 ال ایکس',
      },
      {
        nameEn: 'Tara V1 plus',
        nameFa: 'تارا v1 پلاس',
      },
    ],
  },
  {
    nameEn: 'Toyota',
    nameFa: 'تویوتا',
    children: [
      {
        nameEn: 'Toyota Aurion',
        nameFa: 'تویوتا آریون',
        children: [
          {
            nameEn: 'Toyota Aurion sport',
            nameFa: 'تویوتا آریون اسپرت',
          },
          {
            nameEn: 'Toyota Aurion grand',
            nameFa: 'تویوتا آریون گرند',
          },
        ],
      },
      {
        nameEn: 'Toyota FJ Cruiser',
        nameFa: 'تویوتا اف جی کروزر',
      },
      {
        nameEn: 'Toyota Echo',
        nameFa: 'تویوتا اکو',
      },
      {
        nameEn: 'Toyota BZ3',
        nameFa: 'تویوتا بی زد 3 برقی',
      },
      {
        nameEn: 'Toyota Prado 2door',
        nameFa: 'تویوتا پرادو ۲ در',
        children: [
          {
            nameEn: 'Toyota Prado 2door 4 cylinder',
            nameFa: 'تویوتا پرادو ۲ در ۴ سلیندر',
          },
          {
            nameEn: 'Toyota Prado 2door 6 cylinder',
            nameFa: 'تویوتا پرادو ۲ در ۶ سلیندر',
          },
        ],
      },
      {
        nameEn: 'Toyota Prado 4door',
        nameFa: 'تویوتا پرادو ۴ در',
        children: [
          {
            nameEn: 'Toyota Prado 4door 4 cylinder',
            nameFa: 'تویوتا پرادو ۴ در ۴ سلیندر',
          },
          {
            nameEn: 'Toyota Prado 4door 6 cylinder',
            nameFa: 'تویوتا پرادو ۴ در ۶ سلیندر',
          },
          {
            nameEn: 'Toyota Prado 4door 6 cylinder-off road',
            nameFa: 'تویوتا پرادو ۴ در ۶ سلیندر آفرود',
          },
          {
            nameEn: 'Toyota Prado 4door 6 cylinder-on road',
            nameFa: 'تویوتا پرادو ۴ در ۶ سلیندر آنرود',
          },
        ],
      },
      {
        nameEn: 'Toyota Prius',
        nameFa: 'تویوتا پریوس',
        children: [
          {
            nameEn: 'Toyota Prius 2',
            nameFa: 'تویوتا پریوس 2',
          },
          {
            nameEn: 'Toyota Prius 3',
            nameFa: 'تویوتا پریوس 3',
          },
          {
            nameEn: 'Toyota Prius A',
            nameFa: 'تویوتا پریوس A',
          },
          {
            nameEn: 'Toyota Prius B',
            nameFa: 'تویوتا پریوس B',
          },
          {
            nameEn: 'Toyota Prius C',
            nameFa: 'تویوتا پریوس C',
          },
        ],
      },
      {
        nameEn: 'Toyota Highlander Hybrid',
        nameFa: 'تویوتا تویوتا هایلندر هیبرید',
      },
      {
        nameEn: 'Toyota Rav4',
        nameFa: 'تویوتا راوفور',
      },
      {
        nameEn: 'Toyota Rav4 Hybrid',
        nameFa: 'تویوتا راوفور هیبرید',
      },
      {
        nameEn: 'Toyota Celica',
        nameFa: 'تویوتا سلیکا',
      },
      {
        nameEn: 'Toyota Supra',
        nameFa: 'تویوتا سوپرا',
      },
      {
        nameEn: 'Toyota Solara',
        nameFa: 'تویوتا سولارا',
      },
      {
        nameEn: 'Toyota Frontlander Hybrid',
        nameFa: 'تویوتا فرانت لندر هیبرید',
      },
      {
        nameEn: 'Toyota 4runner',
        nameFa: 'تویوتا فررانر',
      },
      {
        nameEn: 'Toyota Furtuner',
        nameFa: 'تویوتا فورچونر',
      },
      {
        nameEn: 'Toyota Carina',
        nameFa: 'تویوتا کارینا',
      },
      {
        nameEn: 'Toyota Crown',
        nameFa: 'تویوتا کراون',
      },
      {
        nameEn: 'Toyota Corolla',
        nameFa: 'تویوتا کرولا',
        children: [
          {
            nameEn: 'Toyota Corolla 1200',
            nameFa: 'تویوتا کرولا 1200',
          },
          {
            nameEn: 'Toyota Corolla 1500',
            nameFa: 'تویوتا کرولا 1500',
          },
          {
            nameEn: 'Toyota Corolla 1800 Hybrid',
            nameFa: 'تویوتا کرولا 1800 هیبرید',
          },
          {
            nameEn: 'Toyota Corolla GLI-automatic-1800cc',
            nameFa: 'تویوتا کرولا اتوماتیک GLI - 1800cc',
          },
          {
            nameEn: 'Toyota Corolla XLI-automatic-1800cc',
            nameFa: 'تویوتا کرولا اتوماتیک XLI - 1800cc',
          },
          {
            nameEn: 'Toyota Corolla GLI-manual-1800cc',
            nameFa: 'تویوتا کرولا دنده‌ای GLI - 1800cc',
          },
          {
            nameEn: 'Toyota Corolla XLI-manual-1800cc',
            nameFa: 'تویوتا کرولا دنده‌ای XLI - 1800cc',
          },
          {
            nameEn: 'Toyota Corolla Corolla CROSS Hybrid',
            nameFa: 'تویوتا کرولا کراس هیبرید',
          },
          {
            nameEn: 'Toyota Corolla GLI-2000cc',
            nameFa: 'تویوتا کرولا GLI 2000cc',
          },
          {
            nameEn: 'Toyota Corolla SE-1600cc',
            nameFa: 'تویوتا کرولا SE 1600cc',
          },
          {
            nameEn: 'Toyota Corolla XLI-2000cc',
            nameFa: 'تویوتا کرولا XLI 2000cc',
          },
        ],
      },
      {
        nameEn: 'Toyota Corona',
        nameFa: 'تویوتا کرونا',
      },
      {
        nameEn: 'Toyota Cressida',
        nameFa: 'تویوتا کریسیدا',
      },
      {
        nameEn: 'Toyota Camry',
        nameFa: 'تویوتا کمری',
        children: [
          {
            nameEn: 'Toyota Camry Camry 2L',
            nameFa: 'تویوتا کمری 2 ال',
          },
          {
            nameEn: 'Toyota Camry Camry 2000 Deluxe',
            nameFa: 'تویوتا کمری 2000 دیلوکس',
          },
          {
            nameEn: 'Toyota Camry Camry 2500 Deluxe',
            nameFa: 'تویوتا کمری 2500 دیلوکس',
          },
          {
            nameEn: 'Toyota Camry Aurion',
            nameFa: 'تویوتا کمری اتاق آریون',
          },
          {
            nameEn: 'Toyota Camry manual',
            nameFa: 'تویوتا کمری دنده‌ای',
          },
          {
            nameEn: 'Toyota Camry Grand-4 cylinder',
            nameFa: 'تویوتا کمری گرند 4 سیلندر',
          },
          {
            nameEn: 'Toyota Camry Grand-6 cylinder',
            nameFa: 'تویوتا کمری گرند 6 سیلندر',
          },
          {
            nameEn: 'Toyota Camry Hybrid Deluxe',
            nameFa: 'تویوتا کمری هیبرید دیلوکس',
          },
          {
            nameEn: 'Toyota Camry GL',
            nameFa: 'تویوتا کمری GL',
          },
          {
            nameEn: 'Toyota Camry GLX',
            nameFa: 'تویوتا کمری GLX',
          },
          {
            nameEn: 'Toyota Camry LE',
            nameFa: 'تویوتا کمری LE',
          },
          {
            nameEn: 'Toyota Camry hybrid-LE',
            nameFa: 'تویوتا کمری LE هیبرید',
          },
          {
            nameEn: 'Toyota Camry SE',
            nameFa: 'تویوتا کمری SE',
          },
          {
            nameEn: 'Toyota Camry hybrid-XLE',
            nameFa: 'تویوتا کمری XLE هیبرید',
          },
        ],
      },
      {
        nameEn: 'Toyota Landcruiser 2door',
        nameFa: 'تویوتا لندکروزر ۲ در',
        children: [
          {
            nameEn: 'Toyota Landcruiser 2door 2F',
            nameFa: 'تویوتا لندکروزر ۲ در 2F',
          },
          {
            nameEn: 'Toyota Landcruiser 2door 3F',
            nameFa: 'تویوتا لندکروزر ۲ در 3F',
          },
        ],
      },
      {
        nameEn: 'Toyota Landcruiser 4door',
        nameFa: 'تویوتا لندکروزر ۴ در',
        children: [
          {
            nameEn: 'Toyota Landcruiser 4door 4000cc',
            nameFa: 'تویوتا لندکروزر ۴ در 4000cc',
          },
          {
            nameEn: 'Toyota Landcruiser 4door 4500cc',
            nameFa: 'تویوتا لندکروزر ۴ در 4500cc',
          },
          {
            nameEn: 'Toyota Landcruiser 4door 4700cc',
            nameFa: 'تویوتا لندکروزر ۴ در 4700cc',
          },
          {
            nameEn: 'Toyota Landcruiser 4door 5700cc',
            nameFa: 'تویوتا لندکروزر ۴ در 5700cc',
          },
        ],
      },
      {
        nameEn: 'Toyota Levin-Turbo 1200CC',
        nameFa: 'تویوتا لوین توربو 1200 سی سی',
      },
      {
        nameEn: 'Toyota Levin-Hybrid 1800CC',
        nameFa: 'تویوتا لوین هیبرید 1800 سی سی',
      },
      {
        nameEn: 'Toyota Venza',
        nameFa: 'تویوتا ونزا',
      },
      {
        nameEn: 'Toyota Hilux single cabin',
        nameFa: 'تویوتا هایلوکس تک کابین',
      },
      {
        nameEn: 'Toyota Hilux double cabin',
        nameFa: 'تویوتا هایلوکس دو کابین',
        children: [
          {
            nameEn: 'Toyota Hilux double cabin automatic',
            nameFa: 'تویوتا هایلوکس دو کابین اتوماتیک',
          },
          {
            nameEn: 'Toyota Hilux double cabin manual',
            nameFa: 'تویوتا هایلوکس دو کابین دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Toyota Hilux double cabin high',
        nameFa: 'تویوتا هایلوکس دو کابین بلند',
        children: [
          {
            nameEn: 'Toyota Hilux double cabin high automatic',
            nameFa: 'تویوتا هایلوکس دو کابین بلند اتوماتیک',
          },
          {
            nameEn: 'Toyota Hilux double cabin high manual',
            nameFa: 'تویوتا هایلوکس دو کابین بلند دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Toyota Yaris Sedan',
        nameFa: 'تویوتا یاریس صندوق دار',
        children: [
          {
            nameEn: 'Toyota Yaris Sedan 1300cc',
            nameFa: 'تویوتا یاریس صندوق دار 1300cc',
          },
          {
            nameEn: 'Toyota Yaris Sedan 1500cc',
            nameFa: 'تویوتا یاریس صندوق دار 1500cc',
          },
        ],
      },
      {
        nameEn: 'Toyota Yaris Hatchback',
        nameFa: 'تویوتا یاریس هاچبک',
        children: [
          {
            nameEn: 'Toyota Yaris Hatchback 1300cc',
            nameFa: 'تویوتا یاریس هاچبک 1300cc',
          },
          {
            nameEn: 'Toyota Yaris Hatchback 1500cc',
            nameFa: 'تویوتا یاریس هاچبک 1500cc',
          },
        ],
      },
      {
        nameEn: 'Toyota Yaris Hatchback Hybrid',
        nameFa: 'تویوتا یاریس هاچبک هیبرید',
      },
      {
        nameEn: 'Toyota bZ4x',
        nameFa: 'تویوتا bZ4x',
      },
      {
        nameEn: 'Toyota C-HR',
        nameFa: 'تویوتا C-HR',
        children: [
          {
            nameEn: 'Toyota C-HR Petrol Singledifferential',
            nameFa: 'تویوتا C-HR بنزینی تک دیفرانسیل',
          },
          {
            nameEn: 'Toyota C-HR Petrol doubledifferential',
            nameFa: 'تویوتا C-HR بنزینی دو دیفرانسیل',
          },
          {
            nameEn: 'Toyota C-HR hybrid',
            nameFa: 'تویوتا C-HR هیبرید',
          },
        ],
      },
      {
        nameEn: 'Toyota GT86',
        nameFa: 'تویوتا GT 86',
        children: [
          {
            nameEn: 'Toyota GT86 automatic',
            nameFa: 'تویوتا GT 86 اتوماتیک',
          },
          {
            nameEn: 'Toyota GT86 manual',
            nameFa: 'تویوتا GT 86 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Toyota Wildlander Luxury Plus',
        nameFa: 'تویوتا Wildlander Luxury Plus',
      },
      {
        nameEn: 'Toyota Pickup',
        nameFa: 'وانت لندکروزر',
        children: [
          {
            nameEn: 'Toyota Pickup Land Cruiser-Pickup-single cabin 2F',
            nameFa: 'وانت لندکروزر تک کابین 2F',
          },
          {
            nameEn: 'Toyota Pickup Land Cruiser-Pickup-single cabin 3F',
            nameFa: 'وانت لندکروزر تک کابین 3F',
          },
          {
            nameEn: 'Toyota Pickup Land Cruiser-Pickup-Single cabin 4.5F',
            nameFa: 'وانت لندکروزر تک کابین 4.5F',
          },
          {
            nameEn: 'Toyota Pickup Land Cruiser-Pickup-Double cabin 3F',
            nameFa: 'وانت لندکروزر دو کابین 3F',
          },
          {
            nameEn: 'Toyota Pickup Land Cruiser-Pickup-Double cabin 4.5F',
            nameFa: 'وانت لندکروزر دو کابین 4.5F',
          },
        ],
      },
      {
        nameEn: 'Toyota Van',
        nameFa: 'ون تویوتا',
        children: [
          {
            nameEn: 'Toyota Van Previa',
            nameFa: 'ون تویوتا پرویا',
          },
          {
            nameEn: 'Toyota Van Hiace',
            nameFa: 'ون تویوتا هایس',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Tiba',
    nameFa: 'تیبا',
    children: [
      {
        nameEn: 'Tiba Hatchback',
        nameFa: 'تیبا 2 (هاچبک)',
        children: [
          {
            nameEn: 'Tiba Hatchback Plus',
            nameFa: 'تیبا 2 (هاچبک) پلاس',
          },
          {
            nameEn: 'Tiba Hatchback EX',
            nameFa: 'تیبا 2 (هاچبک) EX',
          },
          {
            nameEn: 'Tiba Hatchback SX',
            nameFa: 'تیبا 2 (هاچبک) SX',
          },
        ],
      },
      {
        nameEn: 'Tiba Sedan',
        nameFa: 'تیبا صندوق‌دار',
        children: [
          {
            nameEn: 'Tiba Sedan Plus',
            nameFa: 'تیبا صندوق‌دار پلاس',
          },
          {
            nameEn: 'Tiba Sedan EX',
            nameFa: 'تیبا صندوق‌دار EX',
          },
          {
            nameEn: 'Tiba Sedan EX Bi-fuel',
            nameFa: 'تیبا صندوق‌دار EX دوگانه سوز',
          },
          {
            nameEn: 'Tiba Sedan LX',
            nameFa: 'تیبا صندوق‌دار LX',
          },
          {
            nameEn: 'Tiba Sedan LX Bi-fuel',
            nameFa: 'تیبا صندوق‌دار LX دوگانه سوز',
          },
          {
            nameEn: 'Tiba Sedan SL',
            nameFa: 'تیبا صندوق‌دار SL',
          },
          {
            nameEn: 'Tiba Sedan SX',
            nameFa: 'تیبا صندوق‌دار SX',
          },
          {
            nameEn: 'Tiba Sedan SX Bi-fuel',
            nameFa: 'تیبا صندوق‌دار SX دوگانه سوز',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Tigard',
    nameFa: 'تیگارد',
    children: [
      {
        nameEn: 'Tigard L7 PLUS',
        nameFa: 'تیگارد ال 7 پلاس',
      },
      {
        nameEn: 'Tigard X35 PRIME',
        nameFa: 'تیگارد ایکس 35 پرایم',
      },
      {
        nameEn: 'Tigard X35',
        nameFa: 'تیگارد X35',
      },
    ],
  },
  {
    nameEn: 'Jetour',
    nameFa: 'جتور',
    children: [
      {
        nameEn: 'Jetour T2 TRAVELER',
        nameFa: 'جتور تراولر تی 2',
      },
    ],
  },
  {
    nameEn: 'JAC',
    nameFa: 'جک',
    children: [
      {
        nameEn: 'JAC J3 Sedan',
        nameFa: 'جک J3 سدان',
      },
      {
        nameEn: 'JAC J3 Hatchback',
        nameFa: 'جک J3 هاچبک',
      },
      {
        nameEn: 'JAC J4',
        nameFa: 'جک J4',
      },
      {
        nameEn: 'JAC J5',
        nameFa: 'جک J5',
        children: [
          {
            nameEn: 'JAC J5 automatic-1500cc',
            nameFa: 'جک J5 اتوماتیک 1800cc',
          },
          {
            nameEn: 'JAC J5 manual-1500cc',
            nameFa: 'جک J5 دنده‌ای 1500cc',
          },
        ],
      },
      {
        nameEn: 'JAC S3',
        nameFa: 'جک S3',
        children: [
          {
            nameEn: 'JAC S3 automatic',
            nameFa: 'جک S3 اتوماتیک',
          },
        ],
      },
      {
        nameEn: 'JAC S5',
        nameFa: 'جک S5',
        children: [
          {
            nameEn: 'JAC S5 automatic',
            nameFa: 'جک S5 اتوماتیک',
          },
          {
            nameEn: 'JAC S5 manual',
            nameFa: 'جک S5 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'JAC S5 New Face',
        nameFa: 'جک S5 نیوفیس',
      },
      {
        nameEn: 'JAC Van',
        nameFa: 'ون جک',
        children: [
          {
            nameEn: 'JAC Van Refine',
            nameFa: 'ون جک ریفاین',
          },
          {
            nameEn: 'JAC Van Sunray',
            nameFa: 'ون جک سانری',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Jaguar',
    nameFa: 'جگوار',
    children: [
      {
        nameEn: 'Jaguar XJ',
        nameFa: 'جگوار XJ',
      },
    ],
  },
  {
    nameEn: 'Joylong',
    nameFa: 'جوی لانگ',
    children: [
      {
        nameEn: 'Joylong Van',
        nameFa: 'ون جوی لانگ',
      },
    ],
  },
  {
    nameEn: 'JMC',
    nameFa: 'جی‌ام‌سی',
    children: [
      {
        nameEn: 'JMC S350',
        nameFa: 'جی‌ام‌سی S350',
      },
    ],
  },
  {
    nameEn: 'GAC Gonow',
    nameFa: 'جی‌ای‌سی گونو',
    children: [
      {
        nameEn: 'GAC Gonow G5',
        nameFa: 'جی‌ای‌سی گونو G5',
      },
      {
        nameEn: 'GAC Gonow GA3S',
        nameFa: 'جی‌ای‌سی گونو GA3S',
      },
      {
        nameEn: 'GAC Gonow GS5',
        nameFa: 'جی‌ای‌سی گونو GS5',
      },
      {
        nameEn: 'GAC Gonow Pickup',
        nameFa: 'وانت جی‌ای‌سی گونو',
        children: [
          {
            nameEn: 'GAC Gonow Pickup Troy',
            nameFa: 'وانت جی‌ای‌سی گونو تروی',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Jeep',
    nameFa: 'جیپ',
    children: [
      {
        nameEn: 'Jeep Ahoo',
        nameFa: 'جیپ آهو',
      },
      {
        nameEn: 'Jeep Cherokee',
        nameFa: 'جیپ چروکی',
      },
      {
        nameEn: 'Jeep Wrangler',
        nameFa: 'جیپ رنگلر',
      },
      {
        nameEn: 'Jeep Renegade',
        nameFa: 'جیپ رنه گید',
      },
      {
        nameEn: 'Jeep Shahbaz',
        nameFa: 'جیپ شهباز',
      },
      {
        nameEn: 'Jeep Sahra',
        nameFa: 'جیپ صحرا',
      },
      {
        nameEn: 'Jeep Mute',
        nameFa: 'جیپ میوت',
      },
      {
        nameEn: 'Jeep Wagoneer',
        nameFa: 'جیپ واگونیر',
      },
      {
        nameEn: 'Jeep KM',
        nameFa: 'جیپ KM',
      },
      {
        nameEn: 'Jeep Pickup',
        nameFa: 'وانت جیپ',
        children: [
          {
            nameEn: 'Jeep Pickup Simorgh',
            nameFa: 'وانت جیپ سیمرغ',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Geely',
    nameFa: 'جیلی',
    children: [
      {
        nameEn: 'Geely AZKARRA',
        nameFa: 'جیلی ازکارا',
      },
      {
        nameEn: 'Geely BINRUI',
        nameFa: 'جیلی بین روی',
      },
      {
        nameEn: 'Geely PREFACE',
        nameFa: 'جیلی پرفیس',
      },
      {
        nameEn: 'Geely GX3 PRO',
        nameFa: 'جیلی جی ایکس 3 پرو',
      },
      {
        nameEn: 'Geely GEOMETRY C',
        nameFa: 'جیلی ژئومتری سی',
      },
      {
        nameEn: 'Geely COOLRAY PLUS',
        nameFa: 'جیلی کول ری پلاس',
      },
      {
        nameEn: 'Geely MONJARO',
        nameFa: 'جیلی مونجارو',
      },
      {
        nameEn: 'Geely Emgrand 7',
        nameFa: 'جیلی Emgrand 7',
        children: [
          {
            nameEn: 'Geely Emgrand 7 automatic',
            nameFa: 'جیلی Emgrand 7 اتوماتیک',
          },
          {
            nameEn: 'Geely Emgrand 7 manual',
            nameFa: 'جیلی Emgrand 7 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Geely Emgrand 7_RV',
        nameFa: 'جیلی Emgrand 7_RV',
        children: [
          {
            nameEn: 'Geely Emgrand 7_RV automatic',
            nameFa: 'جیلی Emgrand 7_RV اتوماتیک',
          },
          {
            nameEn: 'Geely Emgrand 7_RV manual',
            nameFa: 'جیلی Emgrand 7_RV دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Geely Emgrand X7',
        nameFa: 'جیلی Emgrand X7',
      },
      {
        nameEn: 'Geely GC6',
        nameFa: 'جیلی GC6',
        children: [
          {
            nameEn: 'Geely GC6 excellent',
            nameFa: 'جیلی GC6 اکسلنت',
          },
          {
            nameEn: 'Geely GC6 elite',
            nameFa: 'جیلی GC6 الیت',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Changan',
    nameFa: 'چانگان',
    children: [
      {
        nameEn: 'Changan Hunter Plus pick-up',
        nameFa: 'چانگان پیکاپ هانتر پلاس',
      },
      {
        nameEn: 'Changan Cs 35 2',
        nameFa: 'چانگان CS 35 پلاس تیپ 2',
      },
      {
        nameEn: 'Changan CS 35  3',
        nameFa: 'چانگان CS 35 پلاس تیپ 3',
      },
      {
        nameEn: 'Changan CS 55',
        nameFa: 'چانگان CS 55 پلاس',
      },
      {
        nameEn: 'Changan CS35',
        nameFa: 'چانگان CS35',
      },
      {
        nameEn: 'Changan CS35-ir',
        nameFa: 'چانگان CS35 مونتاژ',
      },
      {
        nameEn: 'Changan EADO',
        nameFa: 'چانگان EADO',
      },
    ],
  },
  {
    nameEn: 'Chery',
    nameFa: 'چری',
    children: [
      {
        nameEn: 'Chery Arrizo 5',
        nameFa: 'چری آریزو 5',
        children: [
          {
            nameEn: 'Chery Arrizo 5 automatic-excellent',
            nameFa: 'چری آریزو 5 اتوماتیک اکسلنت',
          },
          {
            nameEn: 'Chery Arrizo 5 automati-luxury',
            nameFa: 'چری آریزو 5 اتوماتیک لاکچری',
          },
          {
            nameEn: 'Chery Arrizo 5 manual-luxury',
            nameFa: 'چری آریزو 5 دنده‌ای لاکچری',
          },
        ],
      },
      {
        nameEn: 'Chery Arizo 5 sport FL',
        nameFa: 'چری آریزو ۵ اسپرت (اف ال)',
      },
      {
        nameEn: 'Chery Arrizo 5IE New',
        nameFa: 'چری آریزو 5IE جدید',
        children: [
          {
            nameEn: 'Chery Arrizo 5IE New Turbo',
            nameFa: 'چری آریزو 5IE جدید توربو',
          },
        ],
      },
      {
        nameEn: 'Chery Arrizo 5TE',
        nameFa: 'چری آریزو 5TE',
        children: [
          {
            nameEn: 'Chery Arrizo 5TE turbo-excellent',
            nameFa: 'چری آریزو 5TE اکسلنت توربو',
          },
        ],
      },
      {
        nameEn: 'Chery Arrizo 6',
        nameFa: 'چری آریزو 6',
        children: [
          {
            nameEn: 'Chery Arrizo 6 excellent',
            nameFa: 'چری آریزو 6 اکسلنت',
          },
        ],
      },
      {
        nameEn: 'Chery Tiggo 5',
        nameFa: 'چری تیگو 5',
        children: [
          {
            nameEn: 'Chery Tiggo 5 excellent',
            nameFa: 'چری تیگو 5 اکسلنت',
          },
          {
            nameEn: 'Chery Tiggo 5 luxury',
            nameFa: 'چری تیگو 5 لاکچری',
          },
          {
            nameEn: 'Chery Tiggo 5 luxury-sport',
            nameFa: 'چری تیگو 5 لاکچری اسپرت',
          },
          {
            nameEn: 'Chery Tiggo 5 IE',
            nameFa: 'چری تیگو 5 IE',
          },
          {
            nameEn: 'Chery Tiggo 5 IL',
            nameFa: 'چری تیگو 5 IL',
          },
          {
            nameEn: 'Chery Tiggo 5 TE',
            nameFa: 'چری تیگو 5 TE توربو',
          },
        ],
      },
      {
        nameEn: 'Chery Tiggo 7',
        nameFa: 'چری تیگو 7',
        children: [
          {
            nameEn: 'Chery Tiggo 7 excellent',
            nameFa: 'چری تیگو 7 اکسلنت',
          },
          {
            nameEn: 'Chery Tiggo 7 IE',
            nameFa: 'چری تیگو 7 IE',
          },
        ],
      },
      {
        nameEn: 'Chery Queen',
        nameFa: 'چری کویین',
      },
      {
        nameEn: 'Chery Viana A15',
        nameFa: 'چری ویانا A15',
      },
    ],
  },
  {
    nameEn: 'Datsun',
    nameFa: 'داتسون',
    children: [
      {
        nameEn: 'Datsun Car',
        nameFa: 'سواری داتسون',
      },
      {
        nameEn: 'Datsun Pickup',
        nameFa: 'وانت داتسون',
      },
    ],
  },
  {
    nameEn: 'Domy',
    nameFa: 'دامای',
    children: [
      {
        nameEn: 'Domy X7',
        nameFa: 'دامای X7',
      },
    ],
  },
  {
    nameEn: 'Dongfeng',
    nameFa: 'دانگ فنگ',
    children: [
      {
        nameEn: 'Dongfeng Shine Max',
        nameFa: 'دانگ فنگ شاین مکس',
      },
      {
        nameEn: 'Dongfeng E5',
        nameFa: 'دانگ فنگ فنگون ای5',
      },
      {
        nameEn: 'Dongfeng H30',
        nameFa: 'دانگ فنگ H30 کراس',
      },
      {
        nameEn: 'Dongfeng S30',
        nameFa: 'دانگ فنگ S30',
      },
    ],
  },
  {
    nameEn: 'Dayun',
    nameFa: 'دایون',
    children: [
      {
        nameEn: 'Dayun DX',
        nameFa: 'دایون دی ایکس',
      },
      {
        nameEn: 'Dayun Y5',
        nameFa: 'دایون Y5',
      },
      {
        nameEn: 'Dayun Y5 Plus',
        nameFa: 'دایون Y5 پلاس',
      },
      {
        nameEn: 'Dayun Y7',
        nameFa: 'دایون Y7',
      },
    ],
  },
  {
    nameEn: 'Daihatsu',
    nameFa: 'دایهاتسو',
  },
  {
    nameEn: 'Delica',
    nameFa: 'دلیکا',
    children: [
      {
        nameEn: 'Delica Van',
        nameFa: 'ون دلیکا',
        children: [
          {
            nameEn: 'Delica Van Taxi',
            nameFa: 'ون دلیکا تاکسی',
          },
          {
            nameEn: 'Delica Van Personal',
            nameFa: 'ون دلیکا شخصی',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Dena',
    nameFa: 'دنا',
    children: [
      {
        nameEn: 'Dena plus',
        nameFa: 'دنا پلاس',
        children: [
          {
            nameEn: 'Dena plus turbo',
            nameFa: 'دنا پلاس 5 دنده توربو',
          },
          {
            nameEn: 'Dena plus EF7 MT',
            nameFa: 'دنا پلاس 5 دنده ساده EF7',
          },
          {
            nameEn: 'Dena plus Manual 6 Turbo',
            nameFa: 'دنا پلاس 6 دنده توربو',
          },
          {
            nameEn: 'Dena plus 6 Speed Manual',
            nameFa: 'دنا پلاس 6 دنده معمولی',
          },
          {
            nameEn: 'Dena plus 1700cc Automatic',
            nameFa: 'دنا پلاس اتوماتیک',
          },
          {
            nameEn: 'Dena plus Turbo 1',
            nameFa: 'دنا پلاس تیپ ۱ توربو',
          },
          {
            nameEn: 'Dena plus Manual 1',
            nameFa: 'دنا پلاس تیپ ۱ دنده‌ای',
          },
          {
            nameEn: 'Dena plus 1700cc-turbo',
            nameFa: 'دنا پلاس تیپ ۲ توربو',
          },
          {
            nameEn: 'Dena plus 1700cc Manual',
            nameFa: 'دنا پلاس تیپ ۲ دنده‌ای',
          },
          {
            nameEn: 'Dena plus Turbo CVT',
            nameFa: 'دنا پلاس Turbo CVT',
          },
        ],
      },
      {
        nameEn: 'Dena basic',
        nameFa: 'دنا معمولی',
        children: [
          {
            nameEn: 'Dena basic 1700cc',
            nameFa: 'دنا معمولی تیپ ۱',
          },
          {
            nameEn: 'Dena basic 2',
            nameFa: 'دنا معمولی تیپ ۲',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Dodge',
    nameFa: 'دوج',
    children: [
      {
        nameEn: 'Dodge Coronet',
        nameFa: 'دوج کرنت',
      },
      {
        nameEn: 'Dodge Van',
        nameFa: 'ون دوج',
      },
    ],
  },
  {
    nameEn: 'Daewoo',
    nameFa: 'دوو',
    children: [
      {
        nameEn: 'Daewoo Espero',
        nameFa: 'دوو اسپرو',
        children: [
          {
            nameEn: 'Daewoo Espero automatic',
            nameFa: 'دوو اسپرو اتوماتیک',
          },
          {
            nameEn: 'Daewoo Espero manual',
            nameFa: 'دوو اسپرو دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Daewoo Racer',
        nameFa: 'دوو ریسر',
        children: [
          {
            nameEn: 'Daewoo Racer hatchback',
            nameFa: 'دوو ریسر هاچبک',
          },
          {
            nameEn: 'Daewoo Racer GTE',
            nameFa: 'دوو ریسر GTE',
          },
          {
            nameEn: 'Daewoo Racer GTI',
            nameFa: 'دوو ریسر GTI',
          },
        ],
      },
      {
        nameEn: 'Daewoo Cielo',
        nameFa: 'دوو سی یلو',
        children: [
          {
            nameEn: 'Daewoo Cielo sedan',
            nameFa: 'دوو سی یلو سدان',
          },
          {
            nameEn: 'Daewoo Cielo hatchback',
            nameFa: 'دوو سی یلو هاچبک',
          },
        ],
      },
      {
        nameEn: 'Daewoo Matiz',
        nameFa: 'دوو ماتیز',
      },
    ],
  },
  {
    nameEn: 'DS',
    nameFa: 'دی‌اس',
    children: [
      {
        nameEn: 'DS 3',
        nameFa: 'دی‌اس 3',
      },
      {
        nameEn: 'DS 5',
        nameFa: 'دی‌اس 5',
      },
      {
        nameEn: 'DS 5LS',
        nameFa: 'دی‌اس 5LS',
      },
      {
        nameEn: 'DS 6',
        nameFa: 'دی‌اس 6',
      },
      {
        nameEn: 'DS Crossback-4',
        nameFa: 'دی‌اس کراس بک 4',
      },
      {
        nameEn: 'DS crossback-7',
        nameFa: 'دی‌اس کراس بک 7',
        children: [
          {
            nameEn: 'DS crossback-7 opera',
            nameFa: 'دی‌اس کراس بک 7 اپرا',
          },
          {
            nameEn: 'DS crossback-7 rivoli',
            nameFa: 'دی‌اس کراس بک 7 ریولی',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Dignity',
    nameFa: 'دیگنیتی',
    children: [
      {
        nameEn: 'Dignity Prime',
        nameFa: 'دیگنیتی پرایم',
      },
      {
        nameEn: 'Dignity Prestige',
        nameFa: 'دیگنیتی پرستیژ',
      },
    ],
  },
  {
    nameEn: 'Deer',
    nameFa: 'دییر',
    children: [
      {
        nameEn: 'Deer Deer',
        nameFa: 'وانت دییر',
      },
    ],
  },
  {
    nameEn: 'Runna',
    nameFa: 'رانا',
    children: [
      {
        nameEn: 'Runna Plus',
        nameFa: 'رانا پلاس',
      },
      {
        nameEn: 'Runna Plus P',
        nameFa: 'رانا پلاس پانوراما',
      },
      {
        nameEn: 'Runna EL',
        nameFa: 'رانا EL',
      },
      {
        nameEn: 'Runna LX',
        nameFa: 'رانا LX',
      },
    ],
  },
  {
    nameEn: 'Rayen',
    nameFa: 'راین',
    children: [
      {
        nameEn: 'Rayen R3',
        nameFa: 'راین R3',
      },
      {
        nameEn: 'Rayen V5',
        nameFa: 'راین V5',
        children: [
          {
            nameEn: 'Rayen V5 automatic',
            nameFa: 'راین V5 اتوماتیک',
          },
          {
            nameEn: 'Rayen V5 manual',
            nameFa: 'راین V5 دنده‌ای',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Renault',
    nameFa: 'رنو',
    children: [
      {
        nameEn: 'Renault 21',
        nameFa: 'رنو 21',
      },
      {
        nameEn: 'Renault 5',
        nameFa: 'رنو 5',
      },
      {
        nameEn: 'Renault 5-ir',
        nameFa: 'رنو 5 مونتاژ',
      },
      {
        nameEn: 'Renault Scala',
        nameFa: 'رنو اسکالا',
        children: [
          {
            nameEn: 'Renault Scala 1600cc',
            nameFa: 'رنو اسکالا 1600cc',
          },
          {
            nameEn: 'Renault Scala convertible',
            nameFa: 'رنو اسکالا کروک',
          },
          {
            nameEn: 'Renault Scala E2',
            nameFa: 'رنو اسکالا E2',
          },
          {
            nameEn: 'Renault Scala E4',
            nameFa: 'رنو اسکالا E4',
          },
        ],
      },
      {
        nameEn: 'Renault Pars Tondar',
        nameFa: 'رنو پارس تندر',
        children: [
          {
            nameEn: 'Renault Pars Tondar manual',
            nameFa: 'رنو پارس تندر دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Renault PK',
        nameFa: 'رنو پی کی',
      },
      {
        nameEn: 'Renault Talisman',
        nameFa: 'رنو تلیسمان',
        children: [
          {
            nameEn: 'Renault Talisman E2',
            nameFa: 'رنو تلیسمان E2',
          },
          {
            nameEn: 'Renault Talisman E3',
            nameFa: 'رنو تلیسمان E3',
          },
        ],
      },
      {
        nameEn: 'Renault Tondar 90',
        nameFa: 'رنو تندر 90 (L90 لوگان)',
        children: [
          {
            nameEn: 'Renault Tondar 90 automatic',
            nameFa: 'رنو تندر 90 (L90 لوگان) اتوماتیک',
          },
          {
            nameEn: 'Renault Tondar 90 station',
            nameFa: 'رنو تندر 90 (L90 لوگان) استیشن (لوگان)',
          },
          {
            nameEn: 'Renault Tondar 90 E0-petrol',
            nameFa: 'رنو تندر 90 (L90 لوگان) E0',
          },
          {
            nameEn: 'Renault Tondar 90 E0-Bi-fuel',
            nameFa: 'رنو تندر 90 (L90 لوگان) E0 دوگانه سوز',
          },
          {
            nameEn: 'Renault Tondar 90 E1-petrol',
            nameFa: 'رنو تندر 90 (L90 لوگان) E1',
          },
          {
            nameEn: 'Renault Tondar 90 E1-Bi-fuel',
            nameFa: 'رنو تندر 90 (L90 لوگان) E1 دوگانه سوز',
          },
          {
            nameEn: 'Renault Tondar 90 E2-petrol',
            nameFa: 'رنو تندر 90 (L90 لوگان) E2',
          },
          {
            nameEn: 'Renault Tondar 90 E2-Bi-fuel',
            nameFa: 'رنو تندر 90 (L90 لوگان) E2 دوگانه سوز',
          },
        ],
      },
      {
        nameEn: 'Renault Tondar 90 plus',
        nameFa: 'رنو تندر 90 پلاس',
        children: [
          {
            nameEn: 'Renault Tondar 90 plus automatic',
            nameFa: 'رنو تندر 90 پلاس اتوماتیک',
          },
          {
            nameEn: 'Renault Tondar 90 plus manual',
            nameFa: 'رنو تندر 90 پلاس دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Renault Duster',
        nameFa: 'رنو داستر',
        children: [
          {
            nameEn: 'Renault Duster PE Singledifferential',
            nameFa: 'رنو داستر PE تک دیفرانسیل',
          },
          {
            nameEn: 'Renault Duster PE doubledifferential',
            nameFa: 'رنو داستر PE دو دیفرانسیل',
          },
          {
            nameEn: 'Renault Duster SE Singledifferential',
            nameFa: 'رنو داستر SE تک دیفرانسیل',
          },
          {
            nameEn: 'Renault Duster SE doubledifferential',
            nameFa: 'رنو داستر SE دو دیفرانسیل',
          },
        ],
      },
      {
        nameEn: 'Renault Sandero',
        nameFa: 'رنو ساندرو',
        children: [
          {
            nameEn: 'Renault Sandero automatic',
            nameFa: 'رنو ساندرو اتوماتیک',
          },
          {
            nameEn: 'Renault Sandero manual',
            nameFa: 'رنو ساندرو دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Renault Sandero-Stepway',
        nameFa: 'رنو ساندرو استپ‌وی',
        children: [
          {
            nameEn: 'Renault Sandero-Stepway automatic',
            nameFa: 'رنو ساندرو استپ‌وی اتوماتیک',
          },
          {
            nameEn: 'Renault Sandero-Stepway manual',
            nameFa: 'رنو ساندرو استپ‌وی دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Renault Sepand',
        nameFa: 'رنو سپند',
      },
      {
        nameEn: 'Renault Safrane',
        nameFa: 'رنو سفران',
        children: [
          {
            nameEn: 'Renault Safrane LE-2500cc',
            nameFa: 'رنو سفران LE 2500cc',
          },
          {
            nameEn: 'Renault Safrane PE-2000cc',
            nameFa: 'رنو سفران PE 2000cc',
          },
          {
            nameEn: 'Renault Safrane PE-2500cc',
            nameFa: 'رنو سفران PE 2500cc',
          },
          {
            nameEn: 'Renault Safrane SE-2000cc',
            nameFa: 'رنو سفران SE 2000cc',
          },
        ],
      },
      {
        nameEn: 'Renault Symbol',
        nameFa: 'رنو سیمبل',
        children: [
          {
            nameEn: 'Renault Symbol LE',
            nameFa: 'رنو سیمبل LE',
          },
          {
            nameEn: 'Renault Symbol PE',
            nameFa: 'رنو سیمبل PE',
          },
          {
            nameEn: 'Renault Symbol SE',
            nameFa: 'رنو سیمبل SE',
          },
        ],
      },
      {
        nameEn: 'Renault Fluence',
        nameFa: 'رنو فلوئنس',
        children: [
          {
            nameEn: 'Renault Fluence manual',
            nameFa: 'رنو فلوئنس دنده‌ای',
          },
          {
            nameEn: 'Renault Fluence E2',
            nameFa: 'رنو فلوئنس E2',
          },
          {
            nameEn: 'Renault Fluence E4',
            nameFa: 'رنو فلوئنس E4',
          },
        ],
      },
      {
        nameEn: 'Renault Captur',
        nameFa: 'رنو کپچر',
      },
      {
        nameEn: 'Renault Koleos',
        nameFa: 'رنو کوليوس',
        children: [
          {
            nameEn: 'Renault Koleos New',
            nameFa: 'رنو کولئوس وارداتی',
          },
          {
            nameEn: 'Renault Koleos first generation',
            nameFa: 'رنو کوليوس نسل اول',
          },
          {
            nameEn: 'Renault Koleos second generation',
            nameFa: 'رنو کوليوس نسل دوم',
          },
        ],
      },
      {
        nameEn: 'Renault Laguna',
        nameFa: 'رنو لاگونا',
        children: [
          {
            nameEn: 'Renault Laguna coupe',
            nameFa: 'رنو لاگونا کوپه',
          },
        ],
      },
      {
        nameEn: 'Renault Latitude',
        nameFa: 'رنو لتیتود',
      },
      {
        nameEn: 'Renault Megan',
        nameFa: 'رنو مگان',
        children: [
          {
            nameEn: 'Renault Megan 1600cc',
            nameFa: 'رنو مگان 1600cc',
          },
          {
            nameEn: 'Renault Megan 2000cc',
            nameFa: 'رنو مگان 2000cc',
          },
          {
            nameEn: 'Renault Megan convertible',
            nameFa: 'رنو مگان کروک',
          },
          {
            nameEn: 'Renault Megan hatchback',
            nameFa: 'رنو مگان هاچبک',
          },
        ],
      },
      {
        nameEn: 'Renault Megan-ir',
        nameFa: 'رنو مگان مونتاژ',
        children: [
          {
            nameEn: 'Renault Megan-ir 2000cc',
            nameFa: 'رنو مگان مونتاژ 2000cc',
          },
          {
            nameEn: 'Renault Megan-ir E1-1600cc',
            nameFa: 'رنو مگان مونتاژ E1 1600cc',
          },
          {
            nameEn: 'Renault Megan-ir E2-1600cc',
            nameFa: 'رنو مگان مونتاژ E2 1600cc',
          },
        ],
      },
      {
        nameEn: 'Renault Arkana XM3',
        nameFa: 'رنو Arkana XM3',
      },
      {
        nameEn: 'Renault Pickup',
        nameFa: 'وانت رنو',
        children: [
          {
            nameEn: 'Renault Pickup Tondar 90',
            nameFa: 'وانت رنو تندر 90',
          },
        ],
      },
      {
        nameEn: 'Renault Van',
        nameFa: 'ون رنو',
        children: [
          {
            nameEn: 'Renault Van Traffic',
            nameFa: 'ون رنو ترافیک',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Rollsroyce',
    nameFa: 'رولزرویس',
  },
  {
    nameEn: 'Rich',
    nameFa: 'ریچ',
    children: [
      {
        nameEn: 'Rich Rich',
        nameFa: 'پیکاپ ریچ دوکابین',
      },
    ],
  },
  {
    nameEn: 'Respect',
    nameFa: 'ریسپکت',
    children: [
      {
        nameEn: 'Respect Prime',
        nameFa: 'ریسپکت پرایم',
      },
      {
        nameEn: 'Respect RESPECT II',
        nameFa: 'ریسپکت ریسپکت 2',
      },
    ],
  },
  {
    nameEn: 'Rigan',
    nameFa: 'ریگان',
    children: [
      {
        nameEn: 'Rigan Coupa',
        nameFa: 'ریگان کوپا',
        children: [
          {
            nameEn: 'Rigan Coupa exclusive',
            nameFa: 'ریگان کوپا اکسکلوسیو',
          },
          {
            nameEn: 'Rigan Coupa royal',
            nameFa: 'ریگان کوپا رویال',
          },
          {
            nameEn: 'Rigan Coupa flagship',
            nameFa: 'ریگان کوپا فلگ شیپ',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Zamyad',
    nameFa: 'زامیاد',
    children: [
      {
        nameEn: 'Zamyad Padra',
        nameFa: 'زامیاد پادرا',
      },
      {
        nameEn: 'Zamyad Padra Plus',
        nameFa: 'زامیاد پادرا پلاس',
      },
      {
        nameEn: 'Zamyad Dorka',
        nameFa: 'زامیاد درکا',
      },
      {
        nameEn: 'Zamyad Zagros',
        nameFa: 'زامیاد زاگرس',
      },
      {
        nameEn: 'Zamyad Shooka',
        nameFa: 'زامیاد شوکا',
      },
      {
        nameEn: 'Zamyad Karoon',
        nameFa: 'زامیاد کارون',
      },
      {
        nameEn: 'Zamyad Z28',
        nameFa: 'زامیاد وانت نیسان Z28',
      },
      {
        nameEn: 'Zamyad Z 24',
        nameFa: 'زامیاد Z 24',
        children: [
          {
            nameEn: 'Zamyad Z 24 Petrol',
            nameFa: 'زامیاد Z 24 بنزینی',
          },
          {
            nameEn: 'Zamyad Z 24 Petrol Optional',
            nameFa: 'زامیاد Z 24 بنزینی آپشنال',
          },
          {
            nameEn: 'Zamyad Z 24 Bi-fuel',
            nameFa: 'زامیاد Z 24 دوگانه سوز',
          },
          {
            nameEn: 'Zamyad Z 24 Bi-fuel Optional',
            nameFa: 'زامیاد Z 24 دوگانه سوز آپشنال',
          },
          {
            nameEn: 'Zamyad Z 24 diesel',
            nameFa: 'زامیاد Z 24 دیزلی',
          },
        ],
      },
      {
        nameEn: 'Zamyad Z 24 Optional',
        nameFa: 'زامیاد Z 24 آپشنال',
      },
      {
        nameEn: 'Zamyad Z 28',
        nameFa: 'زامیاد Z 28',
      },
    ],
  },
  {
    nameEn: 'ZX_AUTO',
    nameFa: 'زد ایکس اتو',
    children: [
      {
        nameEn: 'ZX_AUTO G9',
        nameFa: 'زد ایکس اتو جی9',
      },
    ],
  },
  {
    nameEn: 'Zotye',
    nameFa: 'زوتی',
    children: [
      {
        nameEn: 'Zotye DL5',
        nameFa: 'زوتی DL5',
      },
      {
        nameEn: 'Zotye Z300-im',
        nameFa: 'زوتی Z300 وارداتی',
      },
    ],
  },
  {
    nameEn: 'SsangYong',
    nameFa: 'سانگ یانگ',
    children: [
      {
        nameEn: 'SsangYong Actyon',
        nameFa: 'سانگ یانگ اکتیون',
      },
      {
        nameEn: 'SsangYong Musso (pick-up)',
        nameFa: 'سانگ یانگ پیکاپ موسو',
      },
      {
        nameEn: 'SsangYong Tivoli',
        nameFa: 'سانگ یانگ تیوولی',
        children: [
          {
            nameEn: 'SsangYong Tivoli armour',
            nameFa: 'سانگ یانگ تیوولی ارمور',
          },
          {
            nameEn: 'SsangYong Tivoli sport',
            nameFa: 'سانگ یانگ تیوولی اسپرت',
          },
          {
            nameEn: 'SsangYong Tivoli elite',
            nameFa: 'سانگ یانگ تیوولی الیت',
          },
        ],
      },
      {
        nameEn: 'SsangYong Tivoli-IR',
        nameFa: 'سانگ یانگ تیوولی مونتاژ',
        children: [
          {
            nameEn: 'SsangYong Tivoli-IR Special',
            nameFa: 'سانگ یانگ تیوولی مونتاژ اسپشیال توربو',
          },
          {
            nameEn: 'SsangYong Tivoli-IR Solar',
            nameFa: 'سانگ یانگ تیوولی مونتاژ سولار',
          },
          {
            nameEn: 'SsangYong Tivoli-IR Fighter',
            nameFa: 'سانگ یانگ تیوولی مونتاژ فایتر توربو',
          },
          {
            nameEn: 'SsangYong Tivoli-IR Armour',
            nameFa: 'سانگ یانگ تیوولی مونتاژ فیس ۲۰۱۸',
          },
        ],
      },
      {
        nameEn: 'SsangYong Chairman',
        nameFa: 'سانگ یانگ چیرمن',
      },
      {
        nameEn: 'SsangYong Khan',
        nameFa: 'سانگ یانگ خان',
      },
      {
        nameEn: 'SsangYong Rexton',
        nameFa: 'سانگ یانگ رکستون',
        children: [
          {
            nameEn: 'SsangYong Rexton basic',
            nameFa: 'سانگ یانگ رکستون ساده',
          },
          {
            nameEn: 'SsangYong Rexton G4',
            nameFa: 'سانگ یانگ رکستون G4',
          },
        ],
      },
      {
        nameEn: 'SsangYong Rexton-ir',
        nameFa: 'سانگ یانگ رکستون مونتاژ',
        children: [
          {
            nameEn: 'SsangYong Rexton-ir Emperor',
            nameFa: 'سانگ یانگ رکستون مونتاژ امپرور',
          },
          {
            nameEn: 'SsangYong Rexton-ir G4',
            nameFa: 'سانگ یانگ رکستون مونتاژ G4',
          },
        ],
      },
      {
        nameEn: 'SsangYong Rodius',
        nameFa: 'سانگ یانگ رودیوس',
      },
      {
        nameEn: 'SsangYong Kyron',
        nameFa: 'سانگ یانگ کایرون',
      },
      {
        nameEn: 'SsangYong Korando',
        nameFa: 'سانگ یانگ کوراندو',
        children: [
          {
            nameEn: 'SsangYong Korando 2300cc',
            nameFa: 'سانگ یانگ کوراندو 2300cc',
          },
          {
            nameEn: 'SsangYong Korando 3200cc',
            nameFa: 'سانگ یانگ کوراندو 3200cc',
          },
          {
            nameEn: 'SsangYong Korando 2wd',
            nameFa: 'سانگ یانگ Korando 2wd',
          },
          {
            nameEn: 'SsangYong Korando Awd',
            nameFa: 'سانگ یانگ Korando Awd',
          },
        ],
      },
      {
        nameEn: 'SsangYong Musso',
        nameFa: 'سانگ یانگ موسو',
        children: [
          {
            nameEn: 'SsangYong Musso E23M1',
            nameFa: 'سانگ یانگ موسو 2300cc دنده ای',
          },
          {
            nameEn: 'SsangYong Musso E32M3',
            nameFa: 'سانگ یانگ موسو 3200cc اتوماتیک',
          },
          {
            nameEn: 'SsangYong Musso E32M1',
            nameFa: 'سانگ یانگ موسو 3200cc دنده ای',
          },
        ],
      },
      {
        nameEn: 'SsangYong new actyon',
        nameFa: 'سانگ یانگ نیو اکتیون',
        children: [
          {
            nameEn: 'SsangYong new actyon prestige',
            nameFa: 'سانگ یانگ نیو اکتیون پرستیژ',
          },
          {
            nameEn: 'SsangYong new actyon comfort',
            nameFa: 'سانگ یانگ نیو اکتیون کامفورت',
          },
          {
            nameEn: 'SsangYong new actyon luxury',
            nameFa: 'سانگ یانگ نیو اکتیون لاکچری',
          },
        ],
      },
      {
        nameEn: 'SsangYong new-korando',
        nameFa: 'سانگ یانگ نیو کوراندو',
        children: [
          {
            nameEn: 'SsangYong new-korando Optimum',
            nameFa: 'سانگ یانگ نیو کوراندو اپتیموم',
          },
          {
            nameEn: 'SsangYong new-korando Premium',
            nameFa: 'سانگ یانگ نیو کوراندو پرمیوم',
          },
          {
            nameEn: 'SsangYong new-korando Premium Plus',
            nameFa: 'سانگ یانگ نیو کوراندو پرمیوم پلاس',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Saipa',
    nameFa: 'سایپا',
    children: [
      {
        nameEn: 'Saipa Arya',
        nameFa: 'سایپا آریا',
      },
      {
        nameEn: 'Saipa Atlas E',
        nameFa: 'سایپا اطلس E',
      },
      {
        nameEn: 'Saipa Atlas G',
        nameFa: 'سایپا اطلس G',
      },
      {
        nameEn: 'Saipa Atlas GL',
        nameFa: 'سایپا اطلس GL',
      },
      {
        nameEn: 'Saipa Atlas L',
        nameFa: 'سایپا اطلس L',
      },
      {
        nameEn: 'Saipa Atlas S',
        nameFa: 'سایپا اطلس S',
      },
      {
        nameEn: 'Saipa Sahand',
        nameFa: 'سایپا سهند',
      },
      {
        nameEn: 'Saipa Karvan Saipa',
        nameFa: 'سایپا کاروان',
      },
    ],
  },
  {
    nameEn: 'Saina',
    nameFa: 'ساینا',
    children: [
      {
        nameEn: 'Saina automatic',
        nameFa: 'ساینا اتوماتیک',
        children: [
          {
            nameEn: 'Saina automatic EX',
            nameFa: 'ساینا اتوماتیک EX',
          },
          {
            nameEn: 'Saina automatic S',
            nameFa: 'ساینا اتوماتیک S',
          },
        ],
      },
      {
        nameEn: 'Saina manual',
        nameFa: 'ساینا دنده‌ای',
        children: [
          {
            nameEn: 'Saina manual Plus',
            nameFa: 'ساینا دنده‌ای پلاس',
          },
          {
            nameEn: 'Saina manual EX',
            nameFa: 'ساینا دنده‌ای EX',
          },
          {
            nameEn: 'Saina manual G',
            nameFa: 'ساینا دنده‌ای G',
          },
          {
            nameEn: 'Saina manual S',
            nameFa: 'ساینا دنده‌ای S',
          },
          {
            nameEn: 'Saina manual SX',
            nameFa: 'ساینا دنده‌ای SX',
          },
        ],
      },
      {
        nameEn: 'Saina GX',
        nameFa: 'ساینا GX',
      },
      {
        nameEn: 'Saina S',
        nameFa: 'ساینا S اتومات',
      },
    ],
  },
  {
    nameEn: 'Seat',
    nameFa: 'سئات',
    children: [
      {
        nameEn: 'Seat Leon',
        nameFa: 'سئات لئون',
      },
    ],
  },
  {
    nameEn: 'Samand',
    nameFa: 'سمند',
    children: [
      {
        nameEn: 'Samand Sarir',
        nameFa: 'سمند سریر',
      },
      {
        nameEn: 'Samand Soren',
        nameFa: 'سمند سورن',
        children: [
          {
            nameEn: 'Samand Soren basic',
            nameFa: 'سمند سورن معمولی',
          },
          {
            nameEn: 'Samand Soren ELX',
            nameFa: 'سمند سورن ELX',
          },
          {
            nameEn: 'Samand Soren ELX turbo',
            nameFa: 'سمند سورن ELX توربو شارژ',
          },
        ],
      },
      {
        nameEn: 'Samand Soren Plus',
        nameFa: 'سمند سورن پلاس',
      },
      {
        nameEn: 'Samand EL',
        nameFa: 'سمند EL',
        children: [
          {
            nameEn: 'Samand EL petrol',
            nameFa: 'سمند EL بنزینی',
          },
          {
            nameEn: 'Samand EL Bi-fuel',
            nameFa: 'سمند EL دوگانه سوز',
          },
        ],
      },
      {
        nameEn: 'Samand LX',
        nameFa: 'سمند LX',
        children: [
          {
            nameEn: 'Samand LX basic',
            nameFa: 'سمند LX ساده',
          },
          {
            nameEn: 'Samand LX EF7',
            nameFa: 'سمند LX EF7',
          },
          {
            nameEn: 'Samand LX EF7-petrol',
            nameFa: 'سمند LX EF7 بنزینی',
          },
        ],
      },
      {
        nameEn: 'Samand SE',
        nameFa: 'سمند SE',
      },
      {
        nameEn: 'Samand X7',
        nameFa: 'سمند X7',
        children: [
          {
            nameEn: 'Samand X7 petrol',
            nameFa: 'سمند X7 بنزینی',
          },
          {
            nameEn: 'Samand X7 Bi-fuel',
            nameFa: 'سمند X7 دوگانه سوز',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Soueast',
    nameFa: 'سوئیست',
    children: [
      {
        nameEn: 'Soueast DX-3',
        nameFa: 'سوئیست DX 3',
      },
    ],
  },
  {
    nameEn: 'Subaru',
    nameFa: 'سوبارو',
    children: [
      {
        nameEn: 'Subaru Forester',
        nameFa: 'سوبارو فارستر',
      },
      {
        nameEn: 'Subaru Legacy',
        nameFa: 'سوبارو لگاسی',
      },
      {
        nameEn: 'Subaru Way Wave',
        nameFa: 'سوبارو وی ویو',
      },
      {
        nameEn: 'Subaru X7',
        nameFa: 'سوبارو X7',
      },
      {
        nameEn: 'Subaru Pickup',
        nameFa: 'وانت سوبارو',
      },
    ],
  },
  {
    nameEn: 'Suzuki',
    nameFa: 'سوزوکی',
    children: [
      {
        nameEn: 'Suzuki S-PRESSO',
        nameFa: 'سوزوکی اسپرسو',
      },
      {
        nameEn: 'Suzuki BALENO',
        nameFa: 'سوزوکی بالنو',
      },
      {
        nameEn: 'Suzuki Jimny',
        nameFa: 'سوزوکی جیمنی',
      },
      {
        nameEn: 'Suzuki Dzire',
        nameFa: 'سوزوکی دزایر',
      },
      {
        nameEn: 'Suzuki Celerio',
        nameFa: 'سوزوکی سلریو',
      },
      {
        nameEn: 'Suzuki Swift',
        nameFa: 'سوزوکی سوئیفت',
      },
      {
        nameEn: 'Suzuki Ciaz',
        nameFa: 'سوزوکی سیاز',
      },
      {
        nameEn: 'Suzuki Fronx GLX',
        nameFa: 'سوزوکی فرانکس GLX اتوماتیک',
      },
      {
        nameEn: 'Suzuki Kizashi',
        nameFa: 'سوزوکی کیزاشی',
        children: [
          {
            nameEn: 'Suzuki Kizashi automatic',
            nameFa: 'سوزوکی کیزاشی اتوماتیک',
          },
          {
            nameEn: 'Suzuki Kizashi manual',
            nameFa: 'سوزوکی کیزاشی دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Suzuki Grand-Vitara',
        nameFa: 'سوزوکی گرند ویتارا',
        children: [
          {
            nameEn: 'Suzuki Grand-Vitara automatic-2000cc',
            nameFa: 'سوزوکی گرند ویتارا اتوماتیک 2000cc',
          },
          {
            nameEn: 'Suzuki Grand-Vitara manual-2000cc',
            nameFa: 'سوزوکی گرند ویتارا دنده‌ای 2000cc',
          },
          {
            nameEn: 'Suzuki Grand-Vitara Grand Vitara Hybrid',
            nameFa: 'سوزوکی گرند ویتارا گرند ویتارا هیبرید',
          },
        ],
      },
      {
        nameEn: 'Suzuki Grand-Vitara-ir',
        nameFa: 'سوزوکی گرند ویتارا مونتاژ',
        children: [
          {
            nameEn: 'Suzuki Grand-Vitara-ir automatic-2000cc',
            nameFa: 'سوزوکی گرند ویتارا مونتاژ اتوماتیک 2000cc',
          },
          {
            nameEn: 'Suzuki Grand-Vitara-ir automatic-2400cc',
            nameFa: 'سوزوکی گرند ویتارا مونتاژ اتوماتیک 2400cc',
          },
          {
            nameEn: 'Suzuki Grand-Vitara-ir manual-2000cc',
            nameFa: 'سوزوکی گرند ویتارا مونتاژ دنده‌ای 2000cc',
          },
          {
            nameEn: 'Suzuki Grand-Vitara-ir manual-2400cc',
            nameFa: 'سوزوکی گرند ویتارا مونتاژ دنده‌ای 2400cc',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Citroen',
    nameFa: 'سیتروئن',
    children: [
      {
        nameEn: 'Citroen Xantia',
        nameFa: 'سیتروئن زانتیا',
        children: [
          {
            nameEn: 'Citroen Xantia 1800cc',
            nameFa: 'سیتروئن زانتیا 1800cc',
          },
          {
            nameEn: 'Citroen Xantia 2000cc',
            nameFa: 'سیتروئن زانتیا 2000cc',
          },
        ],
      },
      {
        nameEn: 'Citroen Xantia2',
        nameFa: 'سیتروئن زانتیا 2 (فیس لیفت)',
      },
      {
        nameEn: 'Citroen Jian',
        nameFa: 'سیتروئن ژیان',
      },
      {
        nameEn: 'Citroen Sialk',
        nameFa: 'سیتروئن سیلک',
      },
      {
        nameEn: 'Citroen C3',
        nameFa: 'سیتروئن C3 مونتاژ',
        children: [
          {
            nameEn: 'Citroen C3 wo-warmer',
            nameFa: 'سیتروئن C3 مونتاژ بدون گرمکن صندلی',
          },
          {
            nameEn: 'Citroen C3 wt-warmer',
            nameFa: 'سیتروئن C3 مونتاژ گرمکن صندلی',
          },
        ],
      },
      {
        nameEn: 'Citroen C5',
        nameFa: 'سیتروئن C5',
      },
      {
        nameEn: 'Citroen New C5',
        nameFa: 'سیتروئن C5 جدید',
      },
    ],
  },
  {
    nameEn: 'Sinad',
    nameFa: 'سیناد',
  },
  {
    nameEn: 'Sinogold',
    nameFa: 'سینوگلد',
    children: [
      {
        nameEn: 'Sinogold Tango 5',
        nameFa: 'سینوگلد تانگو 5',
      },
    ],
  },
  {
    nameEn: 'Shahin',
    nameFa: 'شاهین',
    children: [
      {
        nameEn: 'Shahin Plus',
        nameFa: 'شاهین پلاس',
      },
      {
        nameEn: 'Shahin G',
        nameFa: 'شاهین G',
      },
      {
        nameEn: 'Shahin G CVT',
        nameFa: 'شاهین G CVT',
      },
      {
        nameEn: 'Shahin GL',
        nameFa: 'شاهین GL دنده ای',
      },
    ],
  },
  {
    nameEn: 'Chevrolet',
    nameFa: 'شورولت',
    children: [
      {
        nameEn: 'Chevrolet Impala',
        nameFa: 'شورولت ایمپالا',
      },
      {
        nameEn: 'Chevrolet Bel Air',
        nameFa: 'شورولت بلر',
      },
      {
        nameEn: 'Chevrolet Blazer',
        nameFa: 'شورولت بلیزر',
      },
      {
        nameEn: 'Chevrolet Royal-ir',
        nameFa: 'شورولت رویال مونتاژ',
      },
      {
        nameEn: 'Chevrolet Suburban',
        nameFa: 'شورولت سابربن',
      },
      {
        nameEn: 'Chevrolet Fleetmaster',
        nameFa: 'شورولت فلیت مستر',
      },
      {
        nameEn: 'Chevrolet Caprice',
        nameFa: 'شورولت کاپریس',
      },
      {
        nameEn: 'Chevrolet Camaro',
        nameFa: 'شورولت کامارو',
      },
      {
        nameEn: 'Chevrolet Monte Carlo',
        nameFa: 'شورولت مونت کارلو',
      },
      {
        nameEn: 'Chevrolet Nova',
        nameFa: 'شورولت نوا',
      },
      {
        nameEn: 'Chevrolet Nova-ir',
        nameFa: 'شورولت نوا مونتاژ',
      },
      {
        nameEn: 'Chevrolet Pickup',
        nameFa: 'وانت شورولت',
      },
      {
        nameEn: 'Chevrolet Van',
        nameFa: 'ون شورولت',
        children: [
          {
            nameEn: 'Chevrolet Van Vandura',
            nameFa: 'ون شورولت وندورا',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Farda',
    nameFa: 'فردا',
    children: [
      {
        nameEn: 'Farda 511',
        nameFa: 'فردا 511',
      },
      {
        nameEn: 'Farda SX5 PLUS',
        nameFa: 'فردا اس ایکس 5 پلاس',
      },
      {
        nameEn: 'Farda m4 Suba',
        nameFa: 'فردا سوبا M4',
      },
      {
        nameEn: 'Farda Suba M4',
        nameFa: 'فردا سوبا M4',
        children: [
          {
            nameEn: 'Farda Suba M4 HEV',
            nameFa: 'فردا سوبا M4 هیبریدی',
          },
        ],
      },
      {
        nameEn: 'Farda Sx5',
        nameFa: 'فردا Sx5',
      },
      {
        nameEn: 'Farda Sx6',
        nameFa: 'فردا Sx6',
      },
      {
        nameEn: 'Farda T5',
        nameFa: 'فردا T5',
      },
    ],
  },
  {
    nameEn: 'Foton',
    nameFa: 'فوتون',
    children: [
      {
        nameEn: 'Foton Tunland G7',
        nameFa: 'فوتون تونلند G7',
      },
      {
        nameEn: 'Foton Sauvana',
        nameFa: 'فوتون ساوانا',
      },
      {
        nameEn: 'Foton Pickup',
        nameFa: 'وانت فوتون',
        children: [
          {
            nameEn: 'Foton Pickup Tunland Petrol doubledifferential',
            nameFa: 'وانت فوتون تونلند دو دیفرانسیل بنزینی',
          },
          {
            nameEn: 'Foton Pickup Tunland diesel doubledifferential',
            nameFa: 'وانت فوتون تونلند دو دیفرانسیل دیزلی',
          },
        ],
      },
      {
        nameEn: 'Foton Van',
        nameFa: 'ون فوتون',
      },
    ],
  },
  {
    nameEn: 'Ford',
    nameFa: 'فورد',
    children: [
      {
        nameEn: 'Ford Taurus',
        nameFa: 'فورد تاروس',
      },
      {
        nameEn: 'Ford Mustang',
        nameFa: 'فورد موستانگ',
      },
      {
        nameEn: 'Ford F150',
        nameFa: 'فورد F150',
      },
    ],
  },
  {
    nameEn: 'Volkswagen',
    nameFa: 'فولکس',
    children: [
      {
        nameEn: 'Volkswagen ID4',
        nameFa: 'فولکس آی دی 4',
      },
      {
        nameEn: 'Volkswagen Atlas',
        nameFa: 'فولکس اطلس',
      },
      {
        nameEn: 'Volkswagen Beetle',
        nameFa: 'فولکس بیتل',
        children: [
          {
            nameEn: 'Volkswagen Beetle convertible',
            nameFa: 'فولکس بیتل کروک',
          },
          {
            nameEn: 'Volkswagen Beetle Coupe',
            nameFa: 'فولکس بیتل کوپه',
          },
        ],
      },
      {
        nameEn: 'Volkswagen Passat',
        nameFa: 'فولکس پاسات',
      },
      {
        nameEn: 'Volkswagen T-ROC',
        nameFa: 'فولکس تی راک',
      },
      {
        nameEn: 'Volkswagen Tiguan',
        nameFa: 'فولکس تیگوان',
      },
      {
        nameEn: 'Volkswagen jetta',
        nameFa: 'فولکس جتا',
      },
      {
        nameEn: 'Volkswagen Jetta VS5',
        nameFa: 'فولکس جتا VS۵',
      },
      {
        nameEn: 'Volkswagen jetta VS7',
        nameFa: 'فولکس جتا VS۷',
      },
      {
        nameEn: 'Volkswagen Caddy',
        nameFa: 'فولکس کدی',
      },
      {
        nameEn: 'Volkswagen Gol',
        nameFa: 'فولکس گل',
      },
      {
        nameEn: 'Volkswagen Golf',
        nameFa: 'فولکس گلف',
        children: [
          {
            nameEn: 'Volkswagen Golf basic',
            nameFa: 'فولکس گلف ساده',
          },
          {
            nameEn: 'Volkswagen Golf GTI',
            nameFa: 'فولکس گلف GTI',
          },
        ],
      },
      {
        nameEn: 'Volkswagen Pickup',
        nameFa: 'وانت فولکس',
      },
      {
        nameEn: 'Volkswagen Van',
        nameFa: 'ون فولکس',
        children: [
          {
            nameEn: 'Volkswagen Van Transporter',
            nameFa: 'ون فولکس ترنسپورتر',
          },
          {
            nameEn: 'Volkswagen Van Caddy',
            nameFa: 'ون فولکس کدی',
          },
          {
            nameEn: 'Volkswagen Van T2',
            nameFa: 'ون فولکس T2',
          },
          {
            nameEn: 'Volkswagen Van T2 Camper',
            nameFa: 'ون فولکس T2 کمبی',
          },
          {
            nameEn: 'Volkswagen Van T3',
            nameFa: 'ون فولکس T3',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Fownix',
    nameFa: 'فونیکس',
    children: [
      {
        nameEn: 'Fownix Arrizo 6 pro',
        nameFa: 'فونیکس آریزو 6 پرو',
      },
      {
        nameEn: 'Fownix ARIZO 6 GT',
        nameFa: 'فونیکس آریزو 6 جی تی',
      },
      {
        nameEn: 'Fownix ARIZO 8',
        nameFa: 'فونیکس آریزو 8',
      },
      {
        nameEn: 'Fownix FX EV',
        nameFa: 'فونیکس اف ایکس ای وی برقی',
      },
      {
        nameEn: 'Fownix Tiggo 7 pro',
        nameFa: 'فونیکس تیگو 7 پرو',
      },
      {
        nameEn: 'Fownix Tiggo 7 pro E plus Plugin hybrid',
        nameFa: 'فونیکس تیگو 7 پرو ای پلاس پلاگین هیبرید',
      },
      {
        nameEn: 'Fownix Tiggo 7 pro Premium',
        nameFa: 'فونیکس تیگو 7 پرو پریمیوم',
      },
      {
        nameEn: 'Fownix Tiggo 7 pro Max',
        nameFa: 'فونیکس تیگو 7 پرو مکس',
      },
      {
        nameEn: 'Fownix Tiggo 8 pro',
        nameFa: 'فونیکس تیگو 8 پرو',
      },
      {
        nameEn: 'Fownix تیگو 8 پرو E plus',
        nameFa: 'فونیکس تیگو 8 پرو ای پلاس',
      },
      {
        nameEn: 'Fownix Tiggo 8 pro Max IE',
        nameFa: 'فونیکس تیگو 8 پرو مکس آی ای',
      },
      {
        nameEn: 'Fownix Tiggo 8 Promax',
        nameFa: 'فونیکس تیگو 8 پرومکس',
      },
      {
        nameEn: 'Fownix Tiggo 8 pro Max E plus Plugin hybrid',
        nameFa: 'فونیکس تیگو 8 پرومکس ای پلاس پلاگین هیبرید',
      },
      {
        nameEn: 'Fownix Fx',
        nameFa: 'فونیکس FX',
        children: [
          {
            nameEn: 'Fownix Fx Excellent',
            nameFa: 'فونیکس FX اکسلنت',
          },
          {
            nameEn: 'Fownix Fx Premium',
            nameFa: 'فونیکس FX پرمیوم',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Fiat',
    nameFa: 'فیات',
    children: [
      {
        nameEn: 'Fiat 500',
        nameFa: 'فیات 500',
      },
      {
        nameEn: 'Fiat 500x',
        nameFa: 'فیات 500 ایکس',
      },
      {
        nameEn: 'Fiat R500',
        nameFa: 'فیات آر 500',
      },
      {
        nameEn: 'Fiat TIPO SEDAN 1600',
        nameFa: 'فیات تیپو سدان 1600',
      },
      {
        nameEn: 'Fiat TIPO CROSS 1600',
        nameFa: 'فیات تیپو کراس 1600',
      },
      {
        nameEn: 'Fiat Siena',
        nameFa: 'فیات سی ینا',
      },
    ],
  },
  {
    nameEn: 'Fidelity',
    nameFa: 'فیدلیتی',
    children: [
      {
        nameEn: 'Fidelity XB1',
        nameFa: 'فیدلیتی ایکس بی 1',
      },
      {
        nameEn: 'Fidelity Prime',
        nameFa: 'فیدلیتی پرایم',
        children: [
          {
            nameEn: 'Fidelity Prime 5seater',
            nameFa: 'فیدلیتی پرایم ۵ نفره',
          },
          {
            nameEn: 'Fidelity Prime 7seater',
            nameFa: 'فیدلیتی پرایم ۷ نفره',
          },
        ],
      },
      {
        nameEn: 'Fidelity FIDELITY PRESTIGE',
        nameFa: 'فیدلیتی پرستیژ',
      },
      {
        nameEn: 'Fidelity Elite',
        nameFa: 'فیدلیتی Elite',
        children: [
          {
            nameEn: 'Fidelity Elite 5 seater',
            nameFa: 'فیدلیتی Elite 5 seater',
          },
          {
            nameEn: 'Fidelity Elite 7 seater',
            nameFa: 'فیدلیتی Elite 7 seater',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Capra',
    nameFa: 'کاپرا',
    children: [
      {
        nameEn: 'Capra Capra 2',
        nameFa: 'کاپرا 2',
      },
      {
        nameEn: 'Capra Single-cabin',
        nameFa: 'کاپرا تک کابین',
        children: [
          {
            nameEn: 'Capra Single-cabin singledifferential',
            nameFa: 'کاپرا تک کابین تک دیفرانسیل',
          },
        ],
      },
      {
        nameEn: 'Capra Double Cabin',
        nameFa: 'کاپرا دو کابین',
        children: [
          {
            nameEn: 'Capra Double Cabin singledifferential',
            nameFa: 'کاپرا دو کابین تک دیفرانسیل',
          },
          {
            nameEn: 'Capra Double Cabin doubledifferential',
            nameFa: 'کاپرا دو کابین دو دیفرانسیل',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Chrysler',
    nameFa: 'کرایسلر',
  },
  {
    nameEn: 'Quick',
    nameFa: 'کوییک',
    children: [
      {
        nameEn: 'Quick Automatic',
        nameFa: 'کوییک اتوماتیک',
        children: [
          {
            nameEn: 'Quick Automatic Full',
            nameFa: 'کوییک اتوماتیک فول',
          },
          {
            nameEn: 'Quick Automatic Full-plus',
            nameFa: 'کوییک اتوماتیک فول پلاس',
          },
          {
            nameEn: 'Quick Automatic P Plus',
            nameFa: 'کوییک اتوماتیک R پلاس',
          },
          {
            nameEn: 'Quick Automatic S',
            nameFa: 'کوییک اتوماتیک S',
          },
        ],
      },
      {
        nameEn: 'Quick manual',
        nameFa: 'کوییک دنده‌ای',
        children: [
          {
            nameEn: 'Quick manual basic',
            nameFa: 'کوییک دنده‌ای ساده',
          },
          {
            nameEn: 'Quick manual G',
            nameFa: 'کوییک دنده‌ای G',
          },
          {
            nameEn: 'Quick manual R',
            nameFa: 'کوییک دنده‌ای R',
          },
          {
            nameEn: 'Quick manual R Plus',
            nameFa: 'کوییک دنده‌ای R Plus',
          },
          {
            nameEn: 'Quick manual S',
            nameFa: 'کوییک دنده‌ای S',
          },
        ],
      },
      {
        nameEn: 'Quick GX',
        nameFa: 'کوییک GX',
        children: [
          {
            nameEn: 'Quick GX L',
            nameFa: 'کوییک GX تیپ L',
          },
        ],
      },
      {
        nameEn: 'Quick GXH',
        nameFa: 'کوییک GXH',
      },
      {
        nameEn: 'Quick GXR',
        nameFa: 'کوییک GXR',
        children: [
          {
            nameEn: 'Quick GXR L',
            nameFa: 'کوییک GXR تیپ L',
          },
        ],
      },
      {
        nameEn: 'Quick RS',
        nameFa: 'کوییک RS',
      },
    ],
  },
  {
    nameEn: 'KG Mobility',
    nameFa: 'کی جی موبیلیتی',
    children: [
      {
        nameEn: 'KG Mobility KORANDO',
        nameFa: 'کی جی موبیلیتی کوراندو',
      },
    ],
  },
  {
    nameEn: 'Kia',
    nameFa: 'کیا',
    children: [
      {
        nameEn: 'Kia Optima',
        nameFa: 'کیا اپتیما',
        children: [
          {
            nameEn: 'Kia Optima 2400cc',
            nameFa: 'کیا اپتیما 2400cc',
          },
          {
            nameEn: 'Kia Optima 2700cc',
            nameFa: 'کیا اپتیما 2700cc',
          },
          {
            nameEn: 'Kia Optima GT Line 2400cc',
            nameFa: 'کیا اپتیما GT Line 2400cc',
          },
        ],
      },
      {
        nameEn: 'Kia Optima-hybrid',
        nameFa: 'کیا اپتیما هیبرید',
      },
      {
        nameEn: 'Kia Opirus',
        nameFa: 'کیا اپیروس',
      },
      {
        nameEn: 'Kia Sportage',
        nameFa: 'کیا اسپورتیج',
        children: [
          {
            nameEn: 'Kia Sportage 2000cc turbo',
            nameFa: 'کیا اسپورتیج 2000cc توربو',
          },
          {
            nameEn: 'Kia Sportage 2400cc',
            nameFa: 'کیا اسپورتیج 2400cc',
          },
          {
            nameEn: 'Kia Sportage 2700cc',
            nameFa: 'کیا اسپورتیج 2700cc',
          },
          {
            nameEn: 'Kia Sportage GT Line-2400cc',
            nameFa: 'کیا اسپورتیج GT Line 2400cc',
          },
          {
            nameEn: 'Kia Sportage 1500 Turbo',
            nameFa: 'کیا Sportage 1500 Turbo',
          },
        ],
      },
      {
        nameEn: 'Kia Pegas',
        nameFa: 'کیا پگاس',
      },
      {
        nameEn: 'Kia Picanto',
        nameFa: 'کیا پیکانتو',
        children: [
          {
            nameEn: 'Kia Picanto PICANTO SPORT',
            nameFa: 'کیا پیکانتو پیکانتو اسپرت',
          },
          {
            nameEn: 'Kia Picanto PICANTO GTLINE',
            nameFa: 'کیا پیکانتو پیکانتو جی تی لاین',
          },
          {
            nameEn: 'Kia Picanto Second generation',
            nameFa: 'کیا پیکانتو نسل دوم (اتاق TA)',
          },
          {
            nameEn: 'Kia Picanto Second generation Sport Pack',
            nameFa: 'کیا پیکانتو نسل دوم اسپورت پک',
          },
          {
            nameEn: 'Kia Picanto Second generation Facelift',
            nameFa: 'کیا پیکانتو نسل دوم فیس لیفت',
          },
        ],
      },
      {
        nameEn: 'Kia Rio',
        nameFa: 'کیا ریو',
        children: [
          {
            nameEn: 'Kia Rio sedan',
            nameFa: 'کیا ریو سدان',
          },
          {
            nameEn: 'Kia Rio hatchback',
            nameFa: 'کیا ریو هاچبک',
          },
        ],
      },
      {
        nameEn: 'Kia Rio-ir',
        nameFa: 'کیا ریو مونتاژ',
        children: [
          {
            nameEn: 'Kia Rio-ir automatic',
            nameFa: 'کیا ریو مونتاژ اتوماتیک',
          },
          {
            nameEn: 'Kia Rio-ir manual',
            nameFa: 'کیا ریو مونتاژ دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Kia Cerato',
        nameFa: 'کیا سراتو',
        children: [
          {
            nameEn: 'Kia Cerato automatic-1600cc',
            nameFa: 'کیا سراتو اتوماتیک 1600cc',
          },
          {
            nameEn: 'Kia Cerato automatic-2000cc',
            nameFa: 'کیا سراتو اتوماتیک 2000cc',
          },
        ],
      },
      {
        nameEn: 'Kia Cerato Coupe',
        nameFa: 'کیا سراتو کوپه',
        children: [
          {
            nameEn: 'Kia Cerato Coupe 1600cc',
            nameFa: 'کیا سراتو کوپه 1600cc',
          },
          {
            nameEn: 'Kia Cerato Coupe 2000cc',
            nameFa: 'کیا سراتو کوپه 2000cc',
          },
        ],
      },
      {
        nameEn: 'Kia Cerato-ir',
        nameFa: 'کیا سراتو مونتاژ',
        children: [
          {
            nameEn: 'Kia Cerato-ir automatic-2000cc',
            nameFa: 'کیا سراتو مونتاژ اتوماتیک 2000cc',
          },
          {
            nameEn: 'Kia Cerato-ir optional-automatic-2000cc',
            nameFa: 'کیا سراتو مونتاژ اتوماتیک آپشنال 2000cc',
          },
          {
            nameEn: 'Kia Cerato-ir manual-1600cc',
            nameFa: 'کیا سراتو مونتاژ دنده‌ای 1600cc',
          },
          {
            nameEn: 'Kia Cerato-ir manual-optional-1600cc',
            nameFa: 'کیا سراتو مونتاژ دنده‌ای آپشنال 1600cc',
          },
        ],
      },
      {
        nameEn: 'Kia Seltos',
        nameFa: 'کیا سلتوس',
      },
      {
        nameEn: 'Kia Sorento',
        nameFa: 'کیا سورنتو',
        children: [
          {
            nameEn: 'Kia Sorento first generation-(2002-2009)',
            nameFa: 'کیا سورنتو نسل اول',
          },
          {
            nameEn: 'Kia Sorento second generation',
            nameFa: 'کیا سورنتو نسل دوم',
          },
          {
            nameEn: 'Kia Sorento third generation-(2016-present)',
            nameFa: 'کیا سورنتو نسل سوم',
          },
          {
            nameEn: 'Kia Sorento GT Line-third generation',
            nameFa: 'کیا سورنتو GT Line نسل سوم',
          },
          {
            nameEn: 'Kia Sorento 4th Generation',
            nameFa: 'کیا Sorento 4th Generation',
          },
        ],
      },
      {
        nameEn: 'Kia soul',
        nameFa: 'کیا سول',
      },
      {
        nameEn: 'Kia Sonet',
        nameFa: 'کیا سونت',
      },
      {
        nameEn: "Kia Cee'd",
        nameFa: 'کیا سید 2023',
      },
      {
        nameEn: 'Kia cadenza',
        nameFa: 'کیا کادنزا',
      },
      {
        nameEn: 'Kia carnival',
        nameFa: 'کیا کارناوال',
      },
      {
        nameEn: 'Kia carens',
        nameFa: 'کیا کارنز',
      },
      {
        nameEn: 'Kia K3',
        nameFa: 'کیا کی 3',
      },
      {
        nameEn: 'Kia K3 GT line',
        nameFa: 'کیا کی 3 جی تی لاین',
      },
      {
        nameEn: 'Kia K5',
        nameFa: 'کیا کی 5',
      },
      {
        nameEn: 'Kia mohave',
        nameFa: 'کیا موهاوی',
        children: [
          {
            nameEn: 'Kia mohave 6 cylinder',
            nameFa: 'کیا موهاوی 6 سیلندر',
          },
          {
            nameEn: 'Kia mohave 8 cylinder',
            nameFa: 'کیا موهاوی 8 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Kia K8',
        nameFa: 'کیا K8',
      },
      {
        nameEn: 'Kia Q3 Sportback',
        nameFa: 'کیا Q3 Sportback',
      },
      {
        nameEn: 'Kia Seltos Turbo',
        nameFa: 'کیا Seltos Turbo',
      },
      {
        nameEn: 'Kia Van',
        nameFa: 'ون کیا',
      },
    ],
  },
  {
    nameEn: 'KMC',
    nameFa: 'کی‌ام‌سی',
    children: [
      {
        nameEn: 'KMC EJ7 PLUS',
        nameFa: 'کی ام سی جی 7 برقی پلاس',
      },
      {
        nameEn: 'KMC A5',
        nameFa: 'کی‌ام‌سی ای 5',
      },
      {
        nameEn: 'KMC X5',
        nameFa: 'کی‌ام‌سی ایکس 5',
      },
      {
        nameEn: 'KMC Eagle EV',
        nameFa: 'کی‌ام‌سی ایگل برقی',
      },
      {
        nameEn: 'KMC T9 pick-up',
        nameFa: 'کی‌ام‌سی پیکاپ تی9',
      },
      {
        nameEn: 'KMC EJ7',
        nameFa: 'کی‌ام‌سی جی 7 برقی',
      },
      {
        nameEn: 'KMC JS6',
        nameFa: 'کی‌ام‌سی جی اس 6',
      },
      {
        nameEn: 'KMC J7',
        nameFa: 'کی‌ام‌سی J7',
      },
      {
        nameEn: 'KMC K7',
        nameFa: 'کی‌ام‌سی K7',
      },
      {
        nameEn: 'KMC T8',
        nameFa: 'کی‌ام‌سی T8',
      },
    ],
  },
  {
    nameEn: 'Great-Wall',
    nameFa: 'گریت وال',
    children: [
      {
        nameEn: 'Great-Wall Tank 300',
        nameFa: 'گریت وال تانک 300',
      },
      {
        nameEn: 'Great-Wall Pickup Wingle 5-single cabin',
        nameFa: 'گریت وال وینگل 5 تک کابین',
        children: [
          {
            nameEn: 'Great-Wall Pickup Wingle 5-single cabin singledifferential',
            nameFa: 'گریت وال وینگل 5 تک کابین تک دیفرانسیل',
          },
          {
            nameEn: 'Great-Wall Pickup Wingle 5-single cabin doubledifferential',
            nameFa: 'گریت وال وینگل 5 تک کابین دو دیفرانسیل',
          },
        ],
      },
      {
        nameEn: 'Great-Wall Pickup Wingle 5-double cabin',
        nameFa: 'گریت وال وینگل 5 دو کابین',
        children: [
          {
            nameEn: 'Great-Wall Pickup Wingle 5-double cabin singledifferential',
            nameFa: 'گریت وال وینگل 5 دو کابین تک دیفرانسیل',
          },
          {
            nameEn: 'Great-Wall Pickup Wingle 5-double cabin doubledifferential',
            nameFa: 'گریت وال وینگل 5 دو کابین دو دیفرانسیل',
          },
        ],
      },
      {
        nameEn: 'Great-Wall C30',
        nameFa: 'گریت وال C30',
        children: [
          {
            nameEn: 'Great-Wall C30 automatic',
            nameFa: 'گریت وال C30 اتوماتیک',
          },
          {
            nameEn: 'Great-Wall C30 manual',
            nameFa: 'گریت وال C30 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Great-Wall Pickup Wingle 3',
        nameFa: 'وانت گریت وال وینگل 3',
      },
      {
        nameEn: 'Great-Wall Van',
        nameFa: 'ون گریت وال',
        children: [
          {
            nameEn: 'Great-Wall Van 13 Seater',
            nameFa: 'ون گریت وال 13 نفره',
          },
          {
            nameEn: 'Great-Wall Van 9 Seater',
            nameFa: 'ون گریت وال 9 نفره',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Gac',
    nameFa: 'گک',
    children: [
      {
        nameEn: 'Gac EMPOW',
        nameFa: 'گک امپو',
      },
      {
        nameEn: 'Gac EMKOO',
        nameFa: 'گک امکو',
      },
      {
        nameEn: 'Gac GS8',
        nameFa: 'گک جی اس 8',
      },
      {
        nameEn: 'Gac Emkoo Hybrid',
        nameFa: 'گک Emkoo Hybrid',
      },
      {
        nameEn: 'Gac Empow Hybrid',
        nameFa: 'گک Empow Hybrid',
      },
      {
        nameEn: 'Gac GS3',
        nameFa: 'گک GS3',
      },
    ],
  },
  {
    nameEn: 'Qingling',
    nameFa: 'گینگ لینگ',
    children: [
      {
        nameEn: 'Qingling TAGA  (pick-up)',
        nameFa: 'گینگ لینگ پیکاپ دو کابین تاگا',
      },
    ],
  },
  {
    nameEn: 'Lada',
    nameFa: 'لادا',
    children: [
      {
        nameEn: 'Lada Granta',
        nameFa: 'لادا گرانتا',
      },
      {
        nameEn: 'Lada Niva Travel',
        nameFa: 'لادا لادا نیوا تراول',
      },
      {
        nameEn: 'Lada Niva',
        nameFa: 'لادا نیوا',
      },
      {
        nameEn: 'Lada Vesta Sport',
        nameFa: 'لادا وستا اسپرت',
      },
      {
        nameEn: 'Lada Vesta Cross',
        nameFa: 'لادا وستا کراس',
      },
    ],
  },
  {
    nameEn: 'Lamari',
    nameFa: 'لاماری',
    children: [
      {
        nameEn: 'Lamari Eama',
        nameFa: 'لاماری ایما',
      },
      {
        nameEn: 'Lamari Eama HEV Hybrid',
        nameFa: 'لاماری Eama HEV Hybrid',
      },
    ],
  },
  {
    nameEn: 'Lamborghini',
    nameFa: 'لامبورگینی',
  },
  {
    nameEn: 'Lexus',
    nameFa: 'لکسوس',
    children: [
      {
        nameEn: 'Lexus CT',
        nameFa: 'لکسوس CT',
        children: [
          {
            nameEn: 'Lexus CT 200-hybrid',
            nameFa: 'لکسوس CT 200 H',
          },
          {
            nameEn: 'Lexus CT 200-hybrid-F-sport',
            nameFa: 'لکسوس CT 200H F',
          },
        ],
      },
      {
        nameEn: 'Lexus ES',
        nameFa: 'لکسوس ES',
        children: [
          {
            nameEn: 'Lexus ES 250',
            nameFa: 'لکسوس ES 250',
          },
          {
            nameEn: 'Lexus ES 350',
            nameFa: 'لکسوس ES 350',
          },
        ],
      },
      {
        nameEn: 'Lexus GS',
        nameFa: 'لکسوس GS',
        children: [
          {
            nameEn: 'Lexus GS 250',
            nameFa: 'لکسوس GS 250',
          },
          {
            nameEn: 'Lexus GS 250-F-sport',
            nameFa: 'لکسوس GS 250 F',
          },
          {
            nameEn: 'Lexus GS 430',
            nameFa: 'لکسوس GS 430',
          },
          {
            nameEn: 'Lexus GS 460',
            nameFa: 'لکسوس GS 460',
          },
        ],
      },
      {
        nameEn: 'Lexus IS',
        nameFa: 'لکسوس IS',
        children: [
          {
            nameEn: 'Lexus IS 250',
            nameFa: 'لکسوس IS 250',
          },
          {
            nameEn: 'Lexus IS 250-F-sport',
            nameFa: 'لکسوس IS 250 F',
          },
          {
            nameEn: 'Lexus IS 300',
            nameFa: 'لکسوس IS 300',
          },
        ],
      },
      {
        nameEn: 'Lexus IS convertible',
        nameFa: 'لکسوس IS کروک',
        children: [
          {
            nameEn: 'Lexus IS convertible 300',
            nameFa: 'لکسوس IS کروک 300',
          },
        ],
      },
      {
        nameEn: 'Lexus LS',
        nameFa: 'لکسوس LS',
        children: [
          {
            nameEn: 'Lexus LS 460L',
            nameFa: 'لکسوس LS 460L',
          },
        ],
      },
      {
        nameEn: 'Lexus LX',
        nameFa: 'لکسوس LX',
        children: [
          {
            nameEn: 'Lexus LX 570',
            nameFa: 'لکسوس LX 570',
          },
        ],
      },
      {
        nameEn: 'Lexus NX 200t',
        nameFa: 'لکسوس NX 200t',
        children: [
          {
            nameEn: 'Lexus NX 200t premium',
            nameFa: 'لکسوس NX 200t پرمیوم',
          },
          {
            nameEn: 'Lexus NX 200t paltinum',
            nameFa: 'لکسوس NX 200t پلاتینیوم',
          },
          {
            nameEn: 'Lexus NX 200t F',
            nameFa: 'لکسوس NX 200t F',
          },
        ],
      },
      {
        nameEn: 'Lexus NX 300 H',
        nameFa: 'لکسوس NX 300 H',
        children: [
          {
            nameEn: 'Lexus NX 300 H 300-hybrid',
            nameFa: 'لکسوس NX 300 H 300',
          },
          {
            nameEn: 'Lexus NX 300 H 300-hybrid-F-sport',
            nameFa: 'لکسوس NX 300 H 300 F',
          },
        ],
      },
      {
        nameEn: 'Lexus RX',
        nameFa: 'لکسوس RX',
        children: [
          {
            nameEn: 'Lexus RX 200t-luxury',
            nameFa: 'لکسوس RX 200T لاکچری',
          },
          {
            nameEn: 'Lexus RX 200T-F-sport',
            nameFa: 'لکسوس RX 200T F',
          },
          {
            nameEn: 'Lexus RX 350',
            nameFa: 'لکسوس RX 350',
          },
          {
            nameEn: 'Lexus RX 350-F-sport',
            nameFa: 'لکسوس RX 350 F',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Land Rover',
    nameFa: 'لندرور',
    children: [
      {
        nameEn: 'Land Rover Discovery',
        nameFa: 'لندرور دیسکاوری',
      },
      {
        nameEn: 'Land Rover Defender',
        nameFa: 'لندرور دیفندر',
      },
      {
        nameEn: 'Land Rover Range Rover',
        nameFa: 'لندرور رنجرور',
      },
      {
        nameEn: 'Land Rover Range Rover-Evoque',
        nameFa: 'لندرور رنجرور ایووک',
      },
      {
        nameEn: 'Land Rover ir',
        nameFa: 'لندرور سری مونتاژ',
      },
      {
        nameEn: 'Land Rover Freelander',
        nameFa: 'لندرور فریلندر',
      },
    ],
  },
  {
    nameEn: 'Landmark',
    nameFa: 'لندمارک',
    children: [
      {
        nameEn: 'Landmark V7',
        nameFa: 'لندمارک V7',
      },
    ],
  },
  {
    nameEn: 'Lotus',
    nameFa: 'لوتوس',
    children: [
      {
        nameEn: 'Lotus Elise',
        nameFa: 'لوتوس الیزه',
        children: [
          {
            nameEn: 'Lotus Elise 220 cup',
            nameFa: 'لوتوس الیزه Cup 220',
          },
          {
            nameEn: 'Lotus Elise S',
            nameFa: 'لوتوس الیزه S',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'LUCANO',
    nameFa: 'لوکانو',
    children: [
      {
        nameEn: 'LUCANO LUCANO 7',
        nameFa: 'لوکانو 7',
      },
      {
        nameEn: 'LUCANO LUCANO 8',
        nameFa: 'لوکانو 8',
      },
    ],
  },
  {
    nameEn: 'Luxgen',
    nameFa: 'لوکسژن',
    children: [
      {
        nameEn: 'Luxgen U6',
        nameFa: 'لوکسژن U6',
      },
    ],
  },
  {
    nameEn: 'Leapmotor',
    nameFa: 'لیپ موتور',
    children: [
      {
        nameEn: 'Leapmotor C01 EREV',
        nameFa: 'لیپ موتور C01 EREV',
      },
      {
        nameEn: 'Leapmotor C01 EV',
        nameFa: 'لیپ موتور C01 EV',
      },
      {
        nameEn: 'Leapmotor C11 EREV',
        nameFa: 'لیپ موتور C11 EREV',
      },
      {
        nameEn: 'Leapmotor C11 EV',
        nameFa: 'لیپ موتور C11 EV',
      },
      {
        nameEn: 'Leapmotor T03 EV',
        nameFa: 'لیپ موتور T03 EV',
      },
    ],
  },
  {
    nameEn: 'Lifan',
    nameFa: 'لیفان',
    children: [
      {
        nameEn: 'Lifan 520',
        nameFa: 'لیفان 520',
      },
      {
        nameEn: 'Lifan 520i',
        nameFa: 'لیفان 520i',
      },
      {
        nameEn: 'Lifan 620',
        nameFa: 'لیفان 620',
        children: [
          {
            nameEn: 'Lifan 620 1600cc',
            nameFa: 'لیفان 620 1600cc',
          },
          {
            nameEn: 'Lifan 620 1800cc',
            nameFa: 'لیفان 620 1800cc',
          },
        ],
      },
      {
        nameEn: 'Lifan 820',
        nameFa: 'لیفان 820',
      },
      {
        nameEn: 'Lifan X50',
        nameFa: 'لیفان X50',
        children: [
          {
            nameEn: 'Lifan X50 automatic',
            nameFa: 'لیفان X50 اتوماتیک',
          },
          {
            nameEn: 'Lifan X50 manual',
            nameFa: 'لیفان X50 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Lifan X60',
        nameFa: 'لیفان X60',
        children: [
          {
            nameEn: 'Lifan X60 automatic',
            nameFa: 'لیفان X60 اتوماتیک',
          },
          {
            nameEn: 'Lifan X60 manual',
            nameFa: 'لیفان X60 دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Lifan X70',
        nameFa: 'لیفان X70',
      },
    ],
  },
  {
    nameEn: 'Maserati',
    nameFa: 'مازراتی',
    children: [
      {
        nameEn: 'Maserati Quattroporte',
        nameFa: 'مازراتی کواتروپورته',
        children: [
          {
            nameEn: 'Maserati Quattroporte basic',
            nameFa: 'مازراتی کواتروپورته ساده',
          },
          {
            nameEn: 'Maserati Quattroporte GTS',
            nameFa: 'مازراتی کواتروپورته GTS',
          },
          {
            nameEn: 'Maserati Quattroporte S',
            nameFa: 'مازراتی کواتروپورته S',
          },
        ],
      },
      {
        nameEn: 'Maserati Granturismo',
        nameFa: 'مازراتی گرن توریسمو',
        children: [
          {
            nameEn: 'Maserati Granturismo basic',
            nameFa: 'مازراتی گرن توریسمو ساده',
          },
          {
            nameEn: 'Maserati Granturismo MC',
            nameFa: 'مازراتی گرن توریسمو MC',
          },
          {
            nameEn: 'Maserati Granturismo S',
            nameFa: 'مازراتی گرن توریسمو S',
          },
        ],
      },
      {
        nameEn: 'Maserati Grancabrio',
        nameFa: 'مازراتی گرن کبریو',
        children: [
          {
            nameEn: 'Maserati Grancabrio basic',
            nameFa: 'مازراتی گرن کبریو ساده',
          },
          {
            nameEn: 'Maserati Grancabrio MC',
            nameFa: 'مازراتی گرن کبریو MC',
          },
          {
            nameEn: 'Maserati Grancabrio S',
            nameFa: 'مازراتی گرن کبریو S',
          },
        ],
      },
      {
        nameEn: 'Maserati Ghibli',
        nameFa: 'مازراتی گیبلی',
      },
    ],
  },
  {
    nameEn: 'Mazda',
    nameFa: 'مزدا',
    children: [
      {
        nameEn: 'Mazda 2-ir',
        nameFa: 'مزدا 2 مونتاژ',
        children: [
          {
            nameEn: 'Mazda 2-ir 2',
            nameFa: 'مزدا 2 مونتاژ تیپ 2',
          },
        ],
      },
      {
        nameEn: 'Mazda 3-ir',
        nameFa: 'مزدا 3 مونتاژ',
        children: [
          {
            nameEn: 'Mazda 3-ir 1',
            nameFa: 'مزدا 3 مونتاژ تیپ 1',
          },
          {
            nameEn: 'Mazda 3-ir 2',
            nameFa: 'مزدا 3 مونتاژ تیپ 2',
          },
          {
            nameEn: 'Mazda 3-ir 3',
            nameFa: 'مزدا 3 مونتاژ تیپ 3',
          },
        ],
      },
      {
        nameEn: 'Mazda 323',
        nameFa: 'مزدا 323',
        children: [
          {
            nameEn: 'Mazda 323 automatic',
            nameFa: 'مزدا 323 اتوماتیک',
          },
          {
            nameEn: 'Mazda 323 manual',
            nameFa: 'مزدا 323 دنده‌ای',
          },
          {
            nameEn: 'Mazda 323 F',
            nameFa: 'مزدا 323 F',
          },
        ],
      },
      {
        nameEn: 'Mazda 3N Sedan-ir',
        nameFa: 'مزدا 3N صندوق‌دار مونتاژ',
        children: [
          {
            nameEn: 'Mazda 3N Sedan-ir 1',
            nameFa: 'مزدا 3N صندوق‌دار مونتاژ تیپ 1',
          },
          {
            nameEn: 'Mazda 3N Sedan-ir 2',
            nameFa: 'مزدا 3N صندوق‌دار مونتاژ تیپ 2',
          },
          {
            nameEn: 'Mazda 3N Sedan-ir 3',
            nameFa: 'مزدا 3N صندوق‌دار مونتاژ تیپ 3',
          },
          {
            nameEn: 'Mazda 3N Sedan-ir 4',
            nameFa: 'مزدا 3N صندوق‌دار مونتاژ تیپ 4',
          },
        ],
      },
      {
        nameEn: 'Mazda 3N Hatchback-ir',
        nameFa: 'مزدا 3N هاچبک مونتاژ',
        children: [
          {
            nameEn: 'Mazda 3N Hatchback-ir 1',
            nameFa: 'مزدا 3N هاچبک مونتاژ تیپ 1',
          },
          {
            nameEn: 'Mazda 3N Hatchback-ir 3',
            nameFa: 'مزدا 3N هاچبک مونتاژ تیپ 3',
          },
        ],
      },
      {
        nameEn: 'Mazda 6',
        nameFa: 'مزدا 6',
      },
      {
        nameEn: 'Mazda 626',
        nameFa: 'مزدا 626',
      },
      {
        nameEn: 'Mazda CX-30',
        nameFa: 'مزدا CX-30',
      },
      {
        nameEn: 'Mazda CX-50',
        nameFa: 'مزدا CX-50',
      },
      {
        nameEn: 'Mazda Pickup',
        nameFa: 'وانت مزدا',
        children: [
          {
            nameEn: 'Mazda Pickup 1000',
            nameFa: 'وانت مزدا 1000',
          },
          {
            nameEn: 'Mazda Pickup 1600',
            nameFa: 'وانت مزدا 1600',
          },
          {
            nameEn: 'Mazda Pickup injector 2000-single cabin petrol',
            nameFa: 'وانت مزدا 2000 تک کابین بنزینی',
          },
          {
            nameEn: 'Mazda Pickup injector 2000-single cabin Bi-fuel',
            nameFa: 'وانت مزدا 2000 تک کابین دوگانه سوز',
          },
          {
            nameEn: 'Mazda Pickup injector 2000-double cabin petrol',
            nameFa: 'وانت مزدا 2000 دو کابین بنزینی',
          },
          {
            nameEn: 'Mazda Pickup injector 2000-double cabin Bi-fuel',
            nameFa: 'وانت مزدا 2000 دو کابین دوگانه سوز',
          },
          {
            nameEn: 'Mazda Pickup 2600',
            nameFa: 'وانت مزدا 2600',
          },
          {
            nameEn: 'Mazda Pickup Cara-single cabin 1700cc',
            nameFa: 'وانت مزدا کارا تک کابین 1700cc',
          },
          {
            nameEn: 'Mazda Pickup Cara-single cabin 2000cc',
            nameFa: 'وانت مزدا کارا تک کابین 2000cc',
          },
          {
            nameEn: 'Mazda Pickup Cara-double cabin 1700cc',
            nameFa: 'وانت مزدا کارا دو کابین 1700cc',
          },
          {
            nameEn: 'Mazda Pickup Cara-double cabin 2000cc',
            nameFa: 'وانت مزدا کارا دو کابین 2000cc',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Maxmotor',
    nameFa: 'مکث موتور',
    children: [
      {
        nameEn: 'Maxmotor Tiara',
        nameFa: 'مکث موتور تیارا',
      },
      {
        nameEn: 'Maxmotor Tiara prime',
        nameFa: 'مکث موتور تیارا پرایم',
      },
      {
        nameEn: 'Maxmotor Kalut',
        nameFa: 'مکث موتور کلوت',
        children: [
          {
            nameEn: 'Maxmotor Kalut Automatic',
            nameFa: 'مکث موتور کلوت اتوماتیک',
          },
          {
            nameEn: 'Maxmotor Kalut manual',
            nameFa: 'مکث موتور کلوت دنده‌ای',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Maxus',
    nameFa: 'مکسوس',
    children: [
      {
        nameEn: 'Maxus Star H',
        nameFa: 'مکسوس استار اچ',
      },
      {
        nameEn: 'Maxus Van',
        nameFa: 'ون مکسوس',
      },
    ],
  },
  {
    nameEn: 'Mitsubishi',
    nameFa: 'میتسوبیشی',
    children: [
      {
        nameEn: 'Mitsubishi Outlander',
        nameFa: 'میتسوبیشی اوتلندر',
        children: [
          {
            nameEn: 'Mitsubishi Outlander Outlander',
            nameFa: 'میتسوبیشی اوتلندر اوتلندر 5 نفره',
          },
          {
            nameEn: 'Mitsubishi Outlander Outlander 7 PERSON',
            nameFa: 'میتسوبیشی اوتلندر اوتلندر 7 نفره',
          },
          {
            nameEn: 'Mitsubishi Outlander 3',
            nameFa: 'میتسوبیشی اوتلندر تیپ 3',
          },
          {
            nameEn: 'Mitsubishi Outlander 4',
            nameFa: 'میتسوبیشی اوتلندر تیپ 4',
          },
          {
            nameEn: 'Mitsubishi Outlander 5',
            nameFa: 'میتسوبیشی اوتلندر تیپ 5',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Outlander PHEV',
        nameFa: 'میتسوبیشی اوتلندر PHEV',
      },
      {
        nameEn: 'Mitsubishi Pajero 2 door',
        nameFa: 'میتسوبیشی پاجرو 2 در',
        children: [
          {
            nameEn: 'Mitsubishi Pajero 2 door 4 cylinder',
            nameFa: 'میتسوبیشی پاجرو 2 در 4 سیلندر',
          },
          {
            nameEn: 'Mitsubishi Pajero 2 door 6 cylinder',
            nameFa: 'میتسوبیشی پاجرو 2 در 6 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Pajero 4 door',
        nameFa: 'میتسوبیشی پاجرو 4 در',
        children: [
          {
            nameEn: 'Mitsubishi Pajero 4 door 4 cylinder',
            nameFa: 'میتسوبیشی پاجرو 4 در 4 سیلندر',
          },
          {
            nameEn: 'Mitsubishi Pajero 4 door 6 cylinder',
            nameFa: 'میتسوبیشی پاجرو 4 در 6 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Pajero-ir',
        nameFa: 'میتسوبیشی پاجرو مونتاژ',
        children: [
          {
            nameEn: 'Mitsubishi Pajero-ir automatic',
            nameFa: 'میتسوبیشی پاجرو مونتاژ اتوماتیک',
          },
          {
            nameEn: 'Mitsubishi Pajero-ir manual',
            nameFa: 'میتسوبیشی پاجرو مونتاژ دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Galant',
        nameFa: 'میتسوبیشی گالانت',
      },
      {
        nameEn: 'Mitsubishi Lancer',
        nameFa: 'میتسوبیشی لنسر',
        children: [
          {
            nameEn: 'Mitsubishi Lancer 1800cc',
            nameFa: 'میتسوبیشی لنسر 1800cc',
          },
          {
            nameEn: 'Mitsubishi Lancer automatic-1600cc',
            nameFa: 'میتسوبیشی لنسر اتوماتیک 1600cc',
          },
          {
            nameEn: 'Mitsubishi Lancer manual-1600cc',
            nameFa: 'میتسوبیشی لنسر دنده‌ای 1600cc',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Mirage',
        nameFa: 'میتسوبیشی میراژ',
      },
      {
        nameEn: 'Mitsubishi ASX',
        nameFa: 'میتسوبیشی ASX',
        children: [
          {
            nameEn: 'Mitsubishi ASX 4',
            nameFa: 'میتسوبیشی ASX تیپ 4',
          },
          {
            nameEn: 'Mitsubishi ASX midline',
            nameFa: 'میتسوبیشی ASX مید لاین',
          },
          {
            nameEn: 'Mitsubishi ASX highline',
            nameFa: 'میتسوبیشی ASX های لاین',
          },
        ],
      },
      {
        nameEn: 'Mitsubishi Eclipse Cross',
        nameFa: 'میتسوبیشی Eclipse Cross',
      },
      {
        nameEn: 'Mitsubishi Pickup',
        nameFa: 'وانت میتسوبیشی',
      },
      {
        nameEn: 'Mitsubishi Van',
        nameFa: 'ون میتسوبیشی',
        children: [
          {
            nameEn: 'Mitsubishi Van Caspian',
            nameFa: 'ون میتسوبیشی کاسپین',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'MINI',
    nameFa: 'مینی',
    children: [
      {
        nameEn: 'MINI Countryman',
        nameFa: 'مینی کانتری من',
        children: [
          {
            nameEn: 'MINI Countryman CountryMan 1500',
            nameFa: 'مینی کانتری من کانتری من 1500',
          },
          {
            nameEn: 'MINI Countryman S',
            nameFa: 'مینی کانتری من S',
          },
        ],
      },
      {
        nameEn: 'MINI Clubman',
        nameFa: 'مینی کلاب من',
        children: [
          {
            nameEn: 'MINI Clubman S',
            nameFa: 'مینی کلاب من S',
          },
        ],
      },
      {
        nameEn: 'MINI Classic',
        nameFa: 'مینی کلاسیک',
      },
      {
        nameEn: 'MINI Resolute edition',
        nameFa: 'مینی کوپر 1500',
      },
      {
        nameEn: 'MINI Cooper S',
        nameFa: 'مینی کوپر S',
        children: [
          {
            nameEn: 'MINI Cooper S 3 door',
            nameFa: 'مینی کوپر S 3 در',
          },
          {
            nameEn: 'MINI Cooper S 5 door',
            nameFa: 'مینی کوپر S 5 در',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'NETA',
    nameFa: 'نتا',
    children: [
      {
        nameEn: 'NETA GT',
        nameFa: 'نتا جی تی',
      },
      {
        nameEn: 'NETA NETA U',
        nameFa: 'نتا یو',
      },
    ],
  },
  {
    nameEn: 'Nissan',
    nameFa: 'نیسان',
    children: [
      {
        nameEn: 'Nissan Altima',
        nameFa: 'نیسان آلتیما',
        children: [
          {
            nameEn: 'Nissan Altima َAltima SL',
            nameFa: 'نیسان آلتیما آلتیما اس ال',
          },
        ],
      },
      {
        nameEn: 'Nissan X-Terra',
        nameFa: 'نیسان ایکس ترا',
      },
      {
        nameEn: 'Nissan X trail',
        nameFa: 'نیسان ایکس تریل',
      },
      {
        nameEn: 'Nissan X-Trail',
        nameFa: 'نیسان ایکس تریل',
        children: [
          {
            nameEn: 'Nissan X-Trail automatic',
            nameFa: 'نیسان ایکس تریل اتوماتیک',
          },
          {
            nameEn: 'Nissan X-Trail manual',
            nameFa: 'نیسان ایکس تریل دنده ای',
          },
        ],
      },
      {
        nameEn: 'Nissan Patrol 2 door',
        nameFa: 'نیسان پاترول 2 در',
        children: [
          {
            nameEn: 'Nissan Patrol 2 door 4 cylinder',
            nameFa: 'نیسان پاترول 2 در 4 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Nissan Patrol 4 door',
        nameFa: 'نیسان پاترول 4 در',
        children: [
          {
            nameEn: 'Nissan Patrol 4 door 4 cylinder',
            nameFa: 'نیسان پاترول 4 در 4 سیلندر',
          },
          {
            nameEn: 'Nissan Patrol 4 door 6 cylinder',
            nameFa: 'نیسان پاترول 4 در 6 سیلندر',
          },
        ],
      },
      {
        nameEn: 'Nissan Pathfinder',
        nameFa: 'نیسان پت فایندر',
      },
      {
        nameEn: 'Nissan Terra',
        nameFa: 'نیسان ترا',
      },
      {
        nameEn: 'Nissan Teana-ir',
        nameFa: 'نیسان تی ینا مونتاژ',
        children: [
          {
            nameEn: 'Nissan Teana-ir HI',
            nameFa: 'نیسان تی ینا مونتاژ HI',
          },
          {
            nameEn: 'Nissan Teana-ir MID',
            nameFa: 'نیسان تی ینا مونتاژ MID',
          },
        ],
      },
      {
        nameEn: 'Nissan Teana-im',
        nameFa: 'نیسان تی ینا وارداتی',
      },
      {
        nameEn: 'Nissan Tiida',
        nameFa: 'نیسان تیدا',
      },
      {
        nameEn: 'Nissan Juke',
        nameFa: 'نیسان جوک',
        children: [
          {
            nameEn: 'Nissan Juke sport',
            nameFa: 'نیسان جوک اسپرت',
          },
          {
            nameEn: 'Nissan Juke skypack',
            nameFa: 'نیسان جوک اسکای پک',
          },
          {
            nameEn: 'Nissan Juke platinum',
            nameFa: 'نیسان جوک پلاتینیوم',
          },
        ],
      },
      {
        nameEn: 'Nissan Roniz',
        nameFa: 'نیسان رونیز',
      },
      {
        nameEn: 'Nissan Sunny',
        nameFa: 'نیسان سانی',
      },
      {
        nameEn: 'Nissan Seranza',
        nameFa: 'نیسان سرانزا',
      },
      {
        nameEn: 'Nissan Sylphy E power',
        nameFa: 'نیسان سیلفی هیبریدی',
        children: [
          {
            nameEn: 'Nissan Sylphy E power max edition',
            nameFa: 'نیسان سیلفی هیبریدی max edition',
          },
          {
            nameEn: 'Nissan Sylphy E power Plus',
            nameFa: 'نیسان سیلفی هیبریدی Plus',
          },
        ],
      },
      {
        nameEn: 'Nissan Sylphy',
        nameFa: 'نیسان سیلفی هیبریدی',
      },
      {
        nameEn: 'Nissan Qashqai',
        nameFa: 'نیسان قشقایی',
        children: [
          {
            nameEn: 'Nissan Qashqai قشقایی ST',
            nameFa: 'نیسان قشقایی قشقایی اس تی',
          },
        ],
      },
      {
        nameEn: 'Nissan Qashqai-ir',
        nameFa: 'نیسان قشقایی مونتاژ',
      },
      {
        nameEn: 'Nissan KICKS',
        nameFa: 'نیسان کیکس',
      },
      {
        nameEn: 'Nissan Maxima-ir',
        nameFa: 'نیسان ماکسیما مونتاژ',
        children: [
          {
            nameEn: 'Nissan Maxima-ir automatic',
            nameFa: 'نیسان ماکسیما مونتاژ اتوماتیک',
          },
          {
            nameEn: 'Nissan Maxima-ir manual',
            nameFa: 'نیسان ماکسیما مونتاژ دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Nissan Maxima-im',
        nameFa: 'نیسان ماکسیما وارداتی',
      },
      {
        nameEn: 'Nissan Murano',
        nameFa: 'نیسان مورانو',
        children: [
          {
            nameEn: 'Nissan Murano LE',
            nameFa: 'نیسان مورانو LE',
          },
          {
            nameEn: 'Nissan Murano SE',
            nameFa: 'نیسان مورانو SE',
          },
          {
            nameEn: 'Nissan Murano SL',
            nameFa: 'نیسان مورانو SL',
          },
        ],
      },
      {
        nameEn: 'Nissan Pickup',
        nameFa: 'وانت نیسان',
        children: [
          {
            nameEn: 'Nissan Pickup Double-Cabin',
            nameFa: 'نیسان پیکاپ دو کابین',
          },
          {
            nameEn: 'Nissan Pickup Patrol',
            nameFa: 'وانت نیسان پاترول',
          },
          {
            nameEn: 'Nissan Pickup single-cabin',
            nameFa: 'وانت نیسان پیکاپ تک کابین',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'Volvo',
    nameFa: 'ولوو',
    children: [
      {
        nameEn: 'Volvo C30',
        nameFa: 'ولوو C30',
      },
      {
        nameEn: 'Volvo C70',
        nameFa: 'ولوو C70',
        children: [
          {
            nameEn: 'Volvo C70 convertible',
            nameFa: 'ولوو C70 کروک',
          },
        ],
      },
      {
        nameEn: 'Volvo V40',
        nameFa: 'ولوو V40',
        children: [
          {
            nameEn: 'Volvo V40 R-Design',
            nameFa: 'ولوو V40 R دیزاین',
          },
          {
            nameEn: 'Volvo V40 R-Design-Plus',
            nameFa: 'ولوو V40 R دیزاین پلاس',
          },
        ],
      },
      {
        nameEn: 'Volvo XC60',
        nameFa: 'ولوو XC60',
        children: [
          {
            nameEn: 'Volvo XC60 R-Design',
            nameFa: 'ولوو XC60 R دیزاین',
          },
          {
            nameEn: 'Volvo XC60 T5',
            nameFa: 'ولوو XC60 T5',
          },
        ],
      },
      {
        nameEn: 'Volvo XC90',
        nameFa: 'ولوو XC90',
        children: [
          {
            nameEn: 'Volvo XC90 Inscription',
            nameFa: 'ولوو XC90 اینسکریپشن',
          },
          {
            nameEn: 'Volvo XC90 Momentum',
            nameFa: 'ولوو XC90 مومنتوم',
          },
          {
            nameEn: 'Volvo XC90 R-Design',
            nameFa: 'ولوو XC90 R دیزاین',
          },
        ],
      },
    ],
  },
  {
    nameEn: 'IranKhodro Van',
    nameFa: 'ون ایران خودرو',
    children: [
      {
        nameEn: 'IranKhodro Van Ghazal',
        nameFa: 'ون ایران خودرو غزال‌',
      },
      {
        nameEn: 'IranKhodro Van Vana',
        nameFa: 'ون ایران خودرو وانا',
      },
    ],
  },
  {
    nameEn: 'Faw',
    nameFa: 'ون فاو',
    children: [
      {
        nameEn: 'Faw Siba',
        nameFa: 'ون فاو سیبا',
      },
      {
        nameEn: 'Faw H5',
        nameFa: 'ون فاو هونگچی H5',
      },
    ],
  },
  {
    nameEn: 'Narvan',
    nameFa: 'ون نارون',
    children: [
      {
        nameEn: 'Narvan Taxi',
        nameFa: 'ون نارون تاکسی',
      },
      {
        nameEn: 'Narvan Personal',
        nameFa: 'ون نارون شخصی',
      },
    ],
  },
  {
    nameEn: 'Venucia',
    nameFa: 'ونوسیا (مکس موتور)',
    children: [
      {
        nameEn: 'Venucia Star',
        nameFa: 'ونوسیا (مکس موتور) استار',
      },
      {
        nameEn: 'Venucia D 60 Plus',
        nameFa: 'ونوسیا (مکس موتور) دی 60 پلاس',
      },
      {
        nameEn: 'Venucia D60EV Plus',
        nameFa: 'ونوسیا (مکس موتور) دی 60 پلاس برقی',
      },
      {
        nameEn: 'Venucia Big V',
        nameFa: 'ونوسیا (مکس موتور) وی آنلاین (بیگ وی)',
      },
      {
        nameEn: 'Venucia V-Online DD-i',
        nameFa: 'ونوسیا (مکس موتور) وی آنلاین دی دی-آی',
      },
    ],
  },
  {
    nameEn: 'Voyah',
    nameFa: 'وویا',
    children: [
      {
        nameEn: 'Voyah Free phev',
        nameFa: 'وویا Free phev',
      },
    ],
  },
  {
    nameEn: 'VGV',
    nameFa: 'وی جی وی (ایلیا خودرو)',
    children: [
      {
        nameEn: 'VGV U75 PLUS',
        nameFa: 'وی جی وی (ایلیا خودرو) یو 75 پلاس',
      },
    ],
  },
  {
    nameEn: 'Hafei Lobo',
    nameFa: 'هافی لوبو',
    children: [
      {
        nameEn: 'Hafei Lobo Lobo',
        nameFa: 'هافی لوبو لوبو',
      },
    ],
  },
  {
    nameEn: 'Hummer',
    nameFa: 'هامر',
    children: [
      {
        nameEn: 'Hummer H2',
        nameFa: 'هامر H2',
      },
    ],
  },
  {
    nameEn: 'Haval',
    nameFa: 'هاوال',
    children: [
      {
        nameEn: 'Haval H2-ir',
        nameFa: 'هاوال H2 مونتاژ',
      },
      {
        nameEn: 'Haval H6',
        nameFa: 'هاوال H6',
      },
      {
        nameEn: 'Haval H6-ir',
        nameFa: 'هاوال H6 مونتاژ',
      },
      {
        nameEn: 'Haval H6 HEV',
        nameFa: 'هاوال H6 هیبرید',
      },
      {
        nameEn: 'Haval H8',
        nameFa: 'هاوال H8',
      },
      {
        nameEn: 'Haval H9',
        nameFa: 'هاوال H9',
      },
      {
        nameEn: 'Haval M4',
        nameFa: 'هاوال M4',
      },
      {
        nameEn: 'Haval M4-ir',
        nameFa: 'هاوال M4 مونتاژ',
      },
    ],
  },
  {
    nameEn: 'Haima',
    nameFa: 'هایما',
    children: [
      {
        nameEn: 'Haima S5',
        nameFa: 'هایما S5',
        children: [
          {
            nameEn: 'Haima S5 6 AT',
            nameFa: 'هایما S5 اتوماتیک ۶ سرعته',
          },
          {
            nameEn: 'Haima S5 AT CVT',
            nameFa: 'هایما S5 اتوماتیک CVT',
          },
        ],
      },
      {
        nameEn: 'Haima S7',
        nameFa: 'هایما S7',
        children: [
          {
            nameEn: 'Haima S7 automatic-2000cc',
            nameFa: 'هایما S7 2000cc',
          },
          {
            nameEn: 'Haima S7 automatic-turbo-1800cc',
            nameFa: 'هایما S7 توربو1800cc',
          },
          {
            nameEn: 'Haima S7 Pro',
            nameFa: 'هایما S7 Pro',
          },
        ],
      },
      {
        nameEn: 'Haima S7 Plus',
        nameFa: 'هایما S7 پلاس',
      },
      {
        nameEn: 'Haima S8',
        nameFa: 'هایما S8',
      },
      {
        nameEn: 'Haima X7',
        nameFa: 'هایما X7',
      },
    ],
  },
  {
    nameEn: 'Hanteng',
    nameFa: 'هن تنگ',
    children: [
      {
        nameEn: 'Hanteng X5-ir',
        nameFa: 'هن تنگ X5 مونتاژ',
      },
      {
        nameEn: 'Hanteng X7-ir',
        nameFa: 'هن تنگ X7 مونتاژ',
      },
    ],
  },
  {
    nameEn: 'Honda',
    nameFa: 'هوندا',
    children: [
      {
        nameEn: 'Honda Accord',
        nameFa: 'هوندا آکورد',
        children: [
          {
            nameEn: 'Honda Accord DX',
            nameFa: 'هوندا آکورد DX',
          },
          {
            nameEn: 'Honda Accord EX',
            nameFa: 'هوندا آکورد EX',
          },
          {
            nameEn: 'Honda Accord EXA',
            nameFa: 'هوندا آکورد EXA',
          },
          {
            nameEn: 'Honda Accord EXB',
            nameFa: 'هوندا آکورد EXB',
          },
          {
            nameEn: 'Honda Accord EXL',
            nameFa: 'هوندا آکورد EXL',
          },
          {
            nameEn: 'Honda Accord LXB',
            nameFa: 'هوندا آکورد LXB',
          },
          {
            nameEn: 'Honda Accord Hybrid',
            nameFa: 'هوندا Accord Hybrid',
          },
        ],
      },
      {
        nameEn: 'Honda ENS1',
        nameFa: 'هوندا ای ان اس 1 برقی',
      },
      {
        nameEn: 'Honda City',
        nameFa: 'هوندا سیتی',
      },
      {
        nameEn: 'Honda Civic',
        nameFa: 'هوندا سیویک',
      },
      {
        nameEn: 'Honda Legend',
        nameFa: 'هوندا لجند',
      },
      {
        nameEn: 'Honda VEZEL',
        nameFa: 'هوندا وزل',
      },
      {
        nameEn: 'Honda CR-V',
        nameFa: 'هوندا CR-V',
        children: [
          {
            nameEn: 'Honda CR-V Touring',
            nameFa: 'هوندا CR-V تورینگ',
          },
          {
            nameEn: 'Honda CR-V EX-L',
            nameFa: 'هوندا CR-V EXL',
          },
        ],
      },
      {
        nameEn: 'Honda CR-X',
        nameFa: 'هوندا CR-X',
      },
      {
        nameEn: 'Honda HR-V',
        nameFa: 'هوندا HR-V',
      },
      {
        nameEn: 'Honda ZR-V Hybrid',
        nameFa: 'هوندا ZR-V Hybrid',
      },
    ],
  },
  {
    nameEn: 'Hongqi',
    nameFa: 'هونگچی',
    children: [
      {
        nameEn: 'Hongqi E-QM5',
        nameFa: 'هونگچی ای کیو ام 5',
      },
    ],
  },
  {
    nameEn: 'Hillman',
    nameFa: 'هیلمن',
  },
  {
    nameEn: 'Hyosow',
    nameFa: 'هیوسو',
    children: [
      {
        nameEn: 'Hyosow T205 Pickup',
        nameFa: 'وانت هیوسو T205',
      },
    ],
  },
  {
    nameEn: 'Hyundai',
    nameFa: 'هیوندای',
    children: [
      {
        nameEn: 'Hyundai Van',
        nameFa: 'ون هیوندای',
        children: [
          {
            nameEn: 'Hyundai Van H1',
            nameFa: 'ون هیوندای H1',
          },
          {
            nameEn: 'Hyundai Van H350',
            nameFa: 'ون هیوندای H350',
          },
        ],
      },
      {
        nameEn: 'Hyundai Azera Grandeur',
        nameFa: 'هیوندای آزرا گرنجور',
        children: [
          {
            nameEn: 'Hyundai Azera Grandeur 2400cc',
            nameFa: 'هیوندای آزرا گرنجور 2400cc',
          },
          {
            nameEn: 'Hyundai Azera Grandeur 3000cc',
            nameFa: 'هیوندای آزرا گرنجور 3000cc',
          },
          {
            nameEn: 'Hyundai Azera Grandeur 3300cc',
            nameFa: 'هیوندای آزرا گرنجور 3300cc',
          },
        ],
      },
      {
        nameEn: 'Hyundai Avante',
        nameFa: 'هیوندای آوانته',
        children: [
          {
            nameEn: 'Hyundai Avante automatic',
            nameFa: 'هیوندای آوانته اتوماتیک',
          },
          {
            nameEn: 'Hyundai Avante manual',
            nameFa: 'هیوندای آوانته دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Hyundai Scoupe',
        nameFa: 'هیوندای اسکوپ',
      },
      {
        nameEn: 'Hyundai Excel',
        nameFa: 'هیوندای اکسل',
      },
      {
        nameEn: 'Hyundai Accent',
        nameFa: 'هیوندای اکسنت',
        children: [
          {
            nameEn: 'Hyundai Accent blue',
            nameFa: 'هیوندای اکسنت بلو',
          },
          {
            nameEn: 'Hyundai Accent basic',
            nameFa: 'هیوندای اکسنت ساده',
          },
        ],
      },
      {
        nameEn: 'Hyundai Accent-ir',
        nameFa: 'هیوندای اکسنت مونتاژ',
      },
      {
        nameEn: 'Hyundai Elantra',
        nameFa: 'هیوندای النترا',
        children: [
          {
            nameEn: 'Hyundai Elantra 1600cc',
            nameFa: 'هیوندای النترا 1600cc',
          },
          {
            nameEn: 'Hyundai Elantra 1800cc',
            nameFa: 'هیوندای النترا 1800cc',
          },
          {
            nameEn: 'Hyundai Elantra 2000cc',
            nameFa: 'هیوندای النترا 2000cc',
          },
        ],
      },
      {
        nameEn: 'Hyundai Elantra-ir',
        nameFa: 'هیوندای النترا مونتاژ',
      },
      {
        nameEn: 'Hyundai Hyundai Elantra 1600',
        nameFa: 'هیوندای النترا وارداتی 1600CC',
      },
      {
        nameEn: 'Hyundai Hyundai Hyundai Elantra 1800',
        nameFa: 'هیوندای النترا وارداتی 2000CC',
      },
      {
        nameEn: 'Hyundai Trajet',
        nameFa: 'هیوندای تراجت',
      },
      {
        nameEn: 'Hyundai Tucson-ix35',
        nameFa: 'هیوندای توسان ix 35',
        children: [
          {
            nameEn: 'Hyundai Tucson-ix35 2000cc',
            nameFa: 'هیوندای توسان ix 35 2000cc',
          },
          {
            nameEn: 'Hyundai Tucson-ix35 2400cc',
            nameFa: 'هیوندای توسان ix 35 2400cc',
          },
          {
            nameEn: 'Hyundai Tucson-ix35 2700cc',
            nameFa: 'هیوندای توسان ix 35 2700cc',
          },
        ],
      },
      {
        nameEn: 'Hyundai Genesis Sedan',
        nameFa: 'هیوندای جنسیس سدان',
      },
      {
        nameEn: 'Hyundai Genesis Coupe',
        nameFa: 'هیوندای جنسیس کوپه',
      },
      {
        nameEn: 'Hyundai Santafe ix45',
        nameFa: 'هیوندای سانتافه ix 45',
        children: [
          {
            nameEn: 'Hyundai Santafe ix45 2400cc',
            nameFa: 'هیوندای سانتافه ix 45 2400cc',
          },
          {
            nameEn: 'Hyundai Santafe ix45 2700cc',
            nameFa: 'هیوندای سانتافه ix 45 2700cc',
          },
          {
            nameEn: 'Hyundai Santafe ix45 3500cc',
            nameFa: 'هیوندای سانتافه ix 45 3500cc',
          },
        ],
      },
      {
        nameEn: 'Hyundai Centennial',
        nameFa: 'هیوندای سنتنیال',
      },
      {
        nameEn: 'Hyundai Sonata-LF',
        nameFa: 'هیوندای سوناتا LF',
      },
      {
        nameEn: 'Hyundai Sonata-LF-hybrid',
        nameFa: 'هیوندای سوناتا LF هیبرید',
        children: [
          {
            nameEn: 'Hyundai Sonata-LF-hybrid GL',
            nameFa: 'هیوندای سوناتا LF هیبرید gl',
          },
          {
            nameEn: 'Hyundai Sonata-LF-hybrid GLS',
            nameFa: 'هیوندای سوناتا LF هیبرید gls',
          },
          {
            nameEn: 'Hyundai Sonata-LF-hybrid GLS-Plus',
            nameFa: 'هیوندای سوناتا LF هیبرید gls plus',
          },
        ],
      },
      {
        nameEn: 'Hyundai Sonata-NF',
        nameFa: 'هیوندای سوناتا NF',
        children: [
          {
            nameEn: 'Hyundai Sonata-NF NF-3300cc',
            nameFa: 'هیوندای سوناتا NF 3300cc',
          },
          {
            nameEn: 'Hyundai Sonata-NF automatic-2400cc',
            nameFa: 'هیوندای سوناتا NF اتوماتیک 2400cc',
          },
          {
            nameEn: 'Hyundai Sonata-NF manual-2400cc',
            nameFa: 'هیوندای سوناتا NF دنده‌ای 2400cc',
          },
        ],
      },
      {
        nameEn: 'Hyundai Sonata-YF',
        nameFa: 'هیوندای سوناتا YF',
      },
      {
        nameEn: 'Hyundai hyundai creta',
        nameFa: 'هیوندای کرتا',
      },
      {
        nameEn: 'Hyundai Kona',
        nameFa: 'هیوندای کونا',
      },
      {
        nameEn: 'Hyundai Veracruz-ix55',
        nameFa: 'هیوندای وراکروز ix55',
      },
      {
        nameEn: 'Hyundai Verna',
        nameFa: 'هیوندای ورنا',
        children: [
          {
            nameEn: 'Hyundai Verna automatic',
            nameFa: 'هیوندای ورنا اتوماتیک',
          },
          {
            nameEn: 'Hyundai Verna manual',
            nameFa: 'هیوندای ورنا دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Hyundai Veloster',
        nameFa: 'هیوندای ولستر',
      },
      {
        nameEn: 'Hyundai FX Coupe',
        nameFa: 'هیوندای FX کوپه',
        children: [
          {
            nameEn: 'Hyundai FX Coupe automatic',
            nameFa: 'هیوندای FX کوپه اتوماتیک',
          },
          {
            nameEn: 'Hyundai FX Coupe manual',
            nameFa: 'هیوندای FX کوپه دنده‌ای',
          },
        ],
      },
      {
        nameEn: 'Hyundai i10-ir',
        nameFa: 'هیوندای i10 مونتاژ',
      },
      {
        nameEn: 'Hyundai i20',
        nameFa: 'هیوندای i20',
      },
      {
        nameEn: 'Hyundai i20-ir',
        nameFa: 'هیوندای i20 مونتاژ',
        children: [
          {
            nameEn: 'Hyundai i20-ir optional',
            nameFa: 'هیوندای i20 مونتاژ آپشنال',
          },
          {
            nameEn: 'Hyundai i20-ir basic',
            nameFa: 'هیوندای i20 مونتاژ ساده',
          },
        ],
      },
      {
        nameEn: 'Hyundai i30',
        nameFa: 'هیوندای i30',
      },
      {
        nameEn: 'Hyundai i40',
        nameFa: 'هیوندای i40',
      },
      {
        nameEn: 'Hyundai i40 Station',
        nameFa: 'هیوندای i40 استیشن',
      },
    ],
  },
  {
    nameEn: 'Uaz',
    nameFa: 'یوآز',
    children: [
      {
        nameEn: 'Uaz Patriot',
        nameFa: 'یوآز پاتریوت',
      },
      {
        nameEn: 'Uaz Pickup',
        nameFa: 'یوآز پیکاپ',
      },
    ],
  },
  {
    nameEn: 'other',
    nameFa: 'سایر',
  },
];
