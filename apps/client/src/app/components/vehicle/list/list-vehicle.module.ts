import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ListVehicleComponent } from './list-vehicle.component';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { IconEditComponent } from "../../../shared/icons/icon-edit.component";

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
    IconEditComponent
],
  providers: [
    VehicleService
  ]
})
export class ListVehicleModule { }
