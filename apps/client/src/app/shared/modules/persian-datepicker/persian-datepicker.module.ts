import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersianDatePickerComponent } from './persian-datepicker.component';
import { ThemeHoverDirective } from './directive/theme-hover.directive';
import { MonthPipe } from './pipe/month.pipe';

@NgModule({
  declarations: [
    PersianDatePickerComponent,
    ThemeHoverDirective,
    MonthPipe,
  ],
  imports: [
    CommonModule
  ],
  exports: [
    PersianDatePickerComponent
  ]
})
export class PersianDatePickerModule {
}
