import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersianCalendarComponent } from './persian-calendar.component';
import { ThemeHoverDirective } from './directive/theme-hover.directive';
import { SharedPipeModule } from '../../shared-pipe.module';

@NgModule({
  declarations: [
    PersianCalendarComponent,
    ThemeHoverDirective,
  ],
  imports: [
    CommonModule,
    SharedPipeModule,
  ],
  exports: [
    PersianCalendarComponent,
  ]
})
export class PersianCalendarModule {
}
