import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { ServiceVehicleComponent } from './service-vehicle.component';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { PersianCalendarModule } from '../../../shared/modules/persian-calendar/persian-calendar.module';
import { SharedPipeModule } from '../../../shared/shared-pipe.module';
import { UiSelectDatePickerModule } from '../../../shared/modules/select-datepicker/select-datepicker.module';
import { LoadingModule } from "../../../shared/modules/loading/loading.module";
import { ServiceService } from '../../../shared/services/service.service';
import { HistoryService } from '../../../shared/services/history.service';


const routes: Routes = [
  {
    path: '',
    component: ServiceVehicleComponent,
  },
];

@NgModule({
  declarations: [ServiceVehicleComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    PersianCalendarModule,
    SharedPipeModule,
    UiSelectDatePickerModule,
    LoadingModule,
    NgSelectModule
],
  providers: [VehicleService, ServiceService, HistoryService],
})
export class ServiceVehicleModule {}
