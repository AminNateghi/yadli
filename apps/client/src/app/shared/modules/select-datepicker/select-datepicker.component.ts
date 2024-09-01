import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Jalali } from 'jalali-ts';
import { IPersianCalendarResult } from '../persian-datepicker/interface/IActiveDate';
import { TranslocoService } from '@jsverse/transloco';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-ui-select-datepicker',
  templateUrl: './select-datepicker.component.html',
})
export class UiSelectDatePickerComponent {
  @Input() value = '';
  @Output() eventSelectedDate = new EventEmitter<string>();

  calendarIsGregorian = false;
  maxDate = Jalali.now().valueOf();
  selectedDate: Date = new Date();

  constructor(private userService: UserService) {
    this.getUserDefaults();
  }

  getUserDefaults() {
    this.userService.view().subscribe({
      next: result => {
        const lang = result.defaultLanguage;
        this.calendarIsGregorian = lang == 'en';
      },
    });
  }

  convertDate(value: string) {
    return value ? new Date(value) : new Date();
  }

  handleSelectedDate(value: IPersianCalendarResult) {
    this.selectedDate = new Date(value.timestamp);
  }

  handleSave() {
    this.eventSelectedDate.emit(this.selectedDate + '');
  }
}
