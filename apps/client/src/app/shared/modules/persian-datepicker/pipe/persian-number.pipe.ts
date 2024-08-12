import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'PersianNumber',
})
export class PersianNumberPipe implements PipeTransform {
  transform(value: string | number) {
    if (!value) {
      return '';
    }

    return PersianNumber(value.toString());
  }
}

export function PersianNumber(value: string) {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return value.toString().replace(/\d/g, x => persianDigits[Number(x)]);
}
