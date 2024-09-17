import { Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Pipe({
  name: 'PersianNumber',
})
export class PersianNumberPipe implements PipeTransform {
  constructor(private translocoService: TranslocoService) {}

  transform(value: number | string, separator?: boolean, decimal?: boolean): string {
    if (!value) {
      return '';
    }

    let result = decimal ? value.toString() : Math.floor(Number(value)).toString();
    if (separator) result = result.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    if (this.translocoService.getActiveLang() != 'en') result = PersianNumber(result.toString());

    return result;
  }
}

export function PersianNumber(value: string) {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return value.toString().replace(/\d/g, x => persianDigits[Number(x)]);
}
