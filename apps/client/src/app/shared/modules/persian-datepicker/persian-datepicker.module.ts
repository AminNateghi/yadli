import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersianDatePickerComponent } from './persian-datepicker.component';
import { ThemeHoverDirective } from './directive/theme-hover.directive';
import { SharedPipeModule } from '../../shared-pipe.module';

@NgModule({
  declarations: [
    PersianDatePickerComponent,
    ThemeHoverDirective,
  ],
  imports: [
    CommonModule,
    SharedPipeModule,
  ],
  exports: [
    PersianDatePickerComponent,
  ]
})
export class PersianDatePickerModule {
}
