import { Pipe, PipeTransform } from '@angular/core';
import { Jalali } from 'jalali-ts';

@Pipe({
  name: 'PersianDate',
})
export class PersianDatePipe implements PipeTransform {
  transform(dateTime: Date, format = 'YYYY/MM/DD'): string {
    const p = Jalali.timestamp(new Date(dateTime).getTime());
    console.log(p, dateTime);

    return p.format(format);
  }
}

type DateFromNowType = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years' | 'caption';
@Pipe({
  name: 'DateFromNow',
})
export class DateFromNowPipe implements PipeTransform {
  transform(dateTime: Date, format: DateFromNowType) {
    // Ensure dates are Date objects
    const startDate = new Date(dateTime);
    const endDate = new Date();

    // Calculate the difference in milliseconds
    const differenceInMilliseconds = endDate.getTime() - startDate.getTime();

    const seconds = Math.floor(differenceInMilliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30.44);
    const years = Math.floor(days / 365.25);

    const getDayCaption = (days: number) => {
      if (days === 0) {
        return 'امروز';
      } else if (days === 1) {
        return 'دیروز';
      } else if (days <= 7) {
        return `${days} روز پیش`;
      } else {
        return `${Math.floor(days / 7)} هفته پیش`;
      }
    };

    if (format == 'caption') return getDayCaption(days);
    else if (format == 'seconds') return seconds;
    else if (format == 'minutes') return minutes;
    else if (format == 'hours') return hours;
    else if (format == 'days') return days;
    else if (format == 'weeks') return weeks;
    else if (format == 'months') return months;
    else if (format == 'years') return years;
    else return '-';
  }
}
