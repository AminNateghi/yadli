import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ListVehicleComponent } from './list-vehicle.component';
import { VehicleService } from '../../../shared/services/vehicle.service';

const routes: Routes = [
  {
    path: '',
    component: ListVehicleComponent
  },
];

@NgModule({
  declarations: [
    ListVehicleComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    TranslocoModule,
],
  providers: [
    VehicleService
  ]
})
export class ListVehicleModule { }
