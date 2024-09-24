import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Jalali } from 'jalali-ts';
import { UserService } from '../../services/user.service';
import { IPersianCalendarResult } from '../persian-calendar/interface/IActiveDate';
import { SharedService } from '../../services/shared.service';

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

  constructor(private userService: UserService, private sharedService: SharedService) {
    this.getUserDefaults();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const v = changes['value'].currentValue;
    if (v) this.selectedDate = new Date(v);
  }

  getUserDefaults() {
    const user = this.sharedService.getUser();
    if (user) {
      this.calendarIsGregorian = user.defaultLanguage == 'en';
    }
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
