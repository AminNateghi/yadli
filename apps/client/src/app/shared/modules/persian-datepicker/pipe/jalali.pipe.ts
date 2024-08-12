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


