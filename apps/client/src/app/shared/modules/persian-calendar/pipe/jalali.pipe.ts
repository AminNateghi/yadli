import { Pipe, PipeTransform } from '@angular/core';
import { Jalali } from 'jalali-ts';

@Pipe({
  name: 'PersianDate',
})
export class PersianDatePipe implements PipeTransform {
  transform(dateTime: Date, format = 'YYYY/MM/DD'): string {
    return Jalali.timestamp(dateTime ? new Date(dateTime).getTime() : new Date().getTime()).format(format);
  }
}
