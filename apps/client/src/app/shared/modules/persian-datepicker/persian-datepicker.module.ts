import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersianDatePickerComponent } from './persian-datepicker.component';
import { ThemeHoverDirective } from './directive/theme-hover.directive';
import { MonthPipe } from './pipe/month.pipe';
import { PersianNumberPipe } from './pipe/persian-number.pipe';

@NgModule({
  declarations: [
    PersianDatePickerComponent,
    ThemeHoverDirective,
    MonthPipe,
    PersianNumberPipe
  ],
  imports: [
    CommonModule
  ],
  exports: [
    PersianDatePickerComponent,
    PersianNumberPipe
  ]
})
export class PersianDatePickerModule {
}
