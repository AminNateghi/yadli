import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'PersianNumber',
})
export class PersianNumberPipe implements PipeTransform {
  transform(value: number | string, separator? : boolean): string {
    if (!value) {
      return '';
    }

    let result = value.toString()
    if(separator) result = result.replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
    result = PersianNumber(result.toString());

    return result
  }
}

export function PersianNumber(value: string) {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return value.toString().replace(/\d/g, x => persianDigits[Number(x)]);
}
