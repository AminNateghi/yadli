import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FuelVehicleComponent } from './fuel-vehicle.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoModule } from '@jsverse/transloco';

const routes: Routes = [
  {
    path: '',
    component: FuelVehicleComponent
  },
];

@NgModule({
  declarations: [
    FuelVehicleComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
  ],
  providers: [
    VehicleService
  ]
})
export class FuelVehicleModule { }
