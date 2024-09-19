import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormVehicleComponent } from './form-vehicle.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoModule } from '@jsverse/transloco';
import { NgSelectModule } from '@ng-select/ng-select';

const routes: Routes = [
  {
    path: '',
    component: FormVehicleComponent
  },
];

@NgModule({
  declarations: [
    FormVehicleComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    NgSelectModule
  ],
  providers: [
    VehicleService
  ]
})
export class FormVehicleModule { }
