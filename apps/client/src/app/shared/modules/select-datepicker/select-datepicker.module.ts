import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectDatePickerComponent } from './select-datepicker.component';
import { TranslocoModule } from '@jsverse/transloco';
import { UserService } from '../../services/user.service';
import { SharedPipeModule } from '../../shared-pipe.module';
import { PersianCalendarModule } from '../persian-calendar/persian-calendar.module';

@NgModule({
  declarations: [
    UiSelectDatePickerComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedPipeModule,
    PersianCalendarModule
],
  exports: [
    UiSelectDatePickerComponent
  ],
  providers: [UserService]
})
export class UiSelectDatePickerModule { }
