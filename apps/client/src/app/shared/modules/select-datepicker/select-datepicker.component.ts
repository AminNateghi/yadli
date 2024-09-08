import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Jalali } from 'jalali-ts';
import { UserService } from '../../services/user.service';
import { IPersianCalendarResult } from '../persian-calendar/interface/IActiveDate';

@Component({
  selector: 'app-ui-select-datepicker',
  templateUrl: './select-datepicker.component.html',
})
export class UiSelectDatePickerComponent implements OnChanges {
  @Input() value = '';
  @Output() eventSelectedDate = new EventEmitter<string>();

  calendarIsGregorian = false;
  maxDate = Jalali.now().valueOf();
  selectedDate: Date = new Date();

  constructor(private userService: UserService) {
    this.getUserDefaults();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const v = changes['value'].currentValue;
    if (v) this.selectedDate = new Date(v);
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
