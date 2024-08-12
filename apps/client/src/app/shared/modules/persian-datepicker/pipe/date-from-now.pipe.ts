import { Pipe, PipeTransform } from '@angular/core';
import { PersianNumber } from './persian-number.pipe';

type DateFromNowType = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years' | 'caption';

@Pipe({
  name: 'DateFromNow',
})
export class DateFromNowPipe implements PipeTransform {
  transform(dateTime: Date, format: DateFromNowType) {
    if (!dateTime) return '-';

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
      let result = '';
      if (days === 0) {
        result = 'امروز';
      } else if (days === 1) {
        result = 'دیروز';
      } else if (days <= 15) {
        result = `${days} روز پیش`;
      } else if (days <= 30) {
        result = `${weeks} هفته پیش`;
      } else if (months < 12) {
        result = `${weeks} ماه پیش`;
      } else {
        result = `${years} سال پیش`;
      }

      return PersianNumber(result);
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
