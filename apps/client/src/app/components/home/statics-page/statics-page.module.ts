import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { StaticsPageComponent } from './statics-page.component';
import { IconFuelComponent } from "../../../shared/icons/icon-fuel.component";
import { HistoryService } from '../../../shared/services/history.service';
import { IconUserComponent } from "../../../shared/icons/icon-user.component";
import { DateFromNowPipe, PersianDatePipe } from '../../../shared/modules/persian-datepicker/pipe/jalali.pipe';

const routes: Routes = [
  {
    path: '',
    component: StaticsPageComponent
  },
];

@NgModule({
  declarations: [
    StaticsPageComponent,
    PersianDatePipe,
    DateFromNowPipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    IconFuelComponent,
    IconUserComponent,
  ],
  providers: [
    HistoryService
  ]
})
export class StaticsPageModule { }
