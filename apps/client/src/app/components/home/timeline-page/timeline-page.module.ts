import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { TimelinePageComponent } from './timeline-page.component';
import { IconFuelComponent } from '../../../shared/icons/icon-fuel.component';
import { HistoryService } from '../../../shared/services/history.service';
import { UserService } from '../../../shared/services/user.service';
import { IconUserComponent } from '../../../shared/icons/icon-user.component';
import { IconTomanComponent } from '../../../shared/icons/icon-toman.component';
import { IconRialComponent } from '../../../shared/icons/icon-rial.component';
import { IconDollarComponent } from '../../../shared/icons/icon-dollar.component';
import { PersianCalendarModule } from '../../../shared/modules/persian-calendar/persian-calendar.module';
import { IconInfoComponent } from '../../../shared/icons/icon-info.component';
import { IconCloseComponent } from '../../../shared/icons/icon-close.component';
import { SharedPipeModule } from '../../../shared/shared-pipe.module';
import { WithoutVehicleModule } from '../../../shared/modules/without-vehicle/without-vehicle.module';

const routes: Routes = [
  {
    path: '',
    component: TimelinePageComponent,
  },
];

@NgModule({
  declarations: [TimelinePageComponent],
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
    IconDollarComponent,
    PersianCalendarModule,
    SharedPipeModule,
    IconInfoComponent,
    IconCloseComponent,
    WithoutVehicleModule,
  ],
  providers: [UserService, HistoryService],
})
export class TimelinePageModule {}
