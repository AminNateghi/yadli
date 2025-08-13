export type JalaliDate = {
  year: number;
  month: number;
  day: number;
  asString: string;
};

// Number of days in Gregorian months (non-leap). Index 0 -> Jan
const GREGORIAN_MONTH_DAYS: readonly number[] = [
  31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
];

function div(a: number, b: number): number {
  return Math.floor(a / b);
}

function isGregorianLeapYear(gy: number): boolean {
  return (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
}

export function jalaliToGregorian(
  jy: number,
  jm: number,
  jd: number
): { year: number; month: number; day: number } {
  
  const jy2 = jy - 979;
  const jm2 = jm - 1;
  const jd2 = jd - 1;

  let jDayNo = 365 * jy2 + div(jy2, 33) * 8 + div((jy2 % 33) + 3, 4);

  for (let i = 0; i < jm2; ++i) {
    jDayNo += i < 6 ? 31 : 30;
  }

  jDayNo += jd2;

  let gDayNo = jDayNo + 79;

  let gy = 1600 + 400 * div(gDayNo, 146097); // 146097 = 365*400 + 400/4 - 400/100 + 400/400
  gDayNo %= 146097;

  let leap = true;
  if (gDayNo >= 36525) {
    gDayNo -= 1;
    gy += 100 * div(gDayNo, 36524);
    gDayNo %= 36524;

    if (gDayNo >= 365) {
      gDayNo += 1;
    } else {
      leap = false;
    }
  }

  gy += 4 * div(gDayNo, 1461); // 1461 = 365*4 + 4/4
  gDayNo %= 1461;

  if (gDayNo >= 366) {
    leap = false;
    gDayNo -= 1;
    gy += div(gDayNo, 365);
    gDayNo = gDayNo % 365;
  }

  let gm = 0;
  let gd = 0;

  for (let i = 0; i < 12; ++i) {
    const v = GREGORIAN_MONTH_DAYS[i] + (i === 1 && leap ? 1 : 0);
    if (gDayNo < v) {
      gm = i + 1; // 1-based
      gd = gDayNo + 1;
      break;
    }
    gDayNo -= v;
  }

  return { year: gy, month: gm, day: gd };
}

export function gregorianToJalali(
  gy: number,
  gm: number,
  gd: number
): JalaliDate {
  const gYear = gy - 1600;
  const gMonth = gm - 1; // 0-based
  const gDay = gd - 1; // 0-based

  let gDayNo =
    365 * gYear +
    div(gYear + 3, 4) -
    div(gYear + 99, 100) +
    div(gYear + 399, 400);

  for (let i = 0; i < gMonth; ++i) {
    gDayNo += GREGORIAN_MONTH_DAYS[i];
  }

  // February leap day
  if (gMonth > 1 && isGregorianLeapYear(gy)) {
    gDayNo += 1;
  }

  gDayNo += gDay;

  let jDayNo = gDayNo - 79;

  const jNp = div(jDayNo, 12053); // 12053 = 365*33 + 8
  jDayNo %= 12053;

  let jy = 979 + 33 * jNp + 4 * div(jDayNo, 1461);

  jDayNo %= 1461;

  if (jDayNo >= 366) {
    jy += div(jDayNo - 1, 365);
    jDayNo = (jDayNo - 1) % 365;
  }

  let jm = 0;
  let jd = 0;

  for (let i = 0; i < 11; ++i) {
    const v = i < 6 ? 31 : 30;
    if (jDayNo < v) {
      jm = i + 1;
      jd = jDayNo + 1;
      break;
    }
    jDayNo -= v;
  }

  if (jm === 0) {
    // last month (12th)
    jm = 12;
    jd = jDayNo + 1;
  }

  return { year: jy, month: jm, day: jd, asString: `${jy}-${jm}-${jd}` };
}
