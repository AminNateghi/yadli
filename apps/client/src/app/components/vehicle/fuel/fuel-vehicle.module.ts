import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FuelVehicleComponent } from './fuel-vehicle.component';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { FuelService } from '../../../shared/services/fuel.service';
import { PersianCalendarModule } from '../../../shared/modules/persian-calendar/persian-calendar.module';
import { SharedPipeModule } from '../../../shared/shared-pipe.module';
import { UiSelectDatePickerModule } from '../../../shared/modules/select-datepicker/select-datepicker.module';
import { LoadingModule } from "../../../shared/modules/loading/loading.module";
import { HistoryService } from '../../../shared/services/history.service';

const routes: Routes = [
  {
    path: '',
    component: FuelVehicleComponent,
  },
];

@NgModule({
  declarations: [FuelVehicleComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    PersianCalendarModule,
    SharedPipeModule,
    UiSelectDatePickerModule,
    LoadingModule
],
  providers: [VehicleService, FuelService, HistoryService],
})
export class FuelVehicleModule {}
