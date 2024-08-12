import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { StaticsPageComponent } from './statics-page.component';
import { IconFuelComponent } from "../../../shared/icons/icon-fuel.component";
import { HistoryService } from '../../../shared/services/history.service';
import { UserService } from '../../../shared/services/user.service';
import { IconUserComponent } from "../../../shared/icons/icon-user.component";
import { PersianDatePipe } from '../../../shared/modules/persian-datepicker/pipe/jalali.pipe';
import { DateFromNowPipe } from '../../../shared/modules/persian-datepicker/pipe/date-from-now.pipe';
import { IconTomanComponent } from "../../../shared/icons/icon-toman.component";
import { IconRialComponent } from "../../../shared/icons/icon-rial.component";
import { IconDollarComponent } from "../../../shared/icons/icon-dollar.component";
import { PersianNumberPipe } from '../../../shared/modules/persian-datepicker/pipe/persian-number.pipe';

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
    PersianNumberPipe,
    DateFromNowPipe,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    IconFuelComponent,
    IconUserComponent,
    IconTomanComponent,
    IconRialComponent,
    IconDollarComponent
],
  providers: [
    UserService,
    HistoryService
  ]
})
export class StaticsPageModule { }
