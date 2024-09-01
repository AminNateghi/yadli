import { NgModule } from '@angular/core';
import { PersianDatePipe } from './modules/persian-calendar/pipe/jalali.pipe';
import { DateFromNowPipe } from './modules/persian-calendar/pipe/date-from-now.pipe';
import { PersianNumberPipe } from './modules/persian-calendar/pipe/persian-number.pipe';
import { MonthPipe } from './modules/persian-calendar/pipe/month.pipe';

@NgModule({
  declarations: [PersianDatePipe, DateFromNowPipe, PersianNumberPipe, MonthPipe],
  exports: [PersianDatePipe, DateFromNowPipe, PersianNumberPipe, MonthPipe],
})
export class SharedPipeModule {}
