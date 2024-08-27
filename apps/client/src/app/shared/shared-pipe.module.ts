import { NgModule } from '@angular/core';
import { PersianDatePipe } from './modules/persian-datepicker/pipe/jalali.pipe';
import { DateFromNowPipe } from './modules/persian-datepicker/pipe/date-from-now.pipe';
import { PersianNumberPipe } from './modules/persian-datepicker/pipe/persian-number.pipe';
import { MonthPipe } from './modules/persian-datepicker/pipe/month.pipe';

@NgModule({
  declarations: [PersianDatePipe, DateFromNowPipe, PersianNumberPipe, MonthPipe],
  exports: [PersianDatePipe, DateFromNowPipe, PersianNumberPipe, MonthPipe],
})
export class SharedPipeModule {}
