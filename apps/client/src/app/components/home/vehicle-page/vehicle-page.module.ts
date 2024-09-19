import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehiclePageComponent } from './vehicle-page.component';
import { IconFuelComponent } from '../../../shared/icons/icon-fuel.component';
import { IconToolsComponent } from '../../../shared/icons/icon-tools.component';
import { IconCostComponent } from '../../../shared/icons/icon-cost.component';
import { WithoutVehicleModule } from '../../../shared/modules/without-vehicle/without-vehicle.module';
import { TranslocoModule } from '@jsverse/transloco';

const routes: Routes = [
  {
    path: '',
    component: VehiclePageComponent,
  },
];

@NgModule({
  declarations: [VehiclePageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    WithoutVehicleModule,
    IconFuelComponent,
    IconToolsComponent,
    IconCostComponent,
  ],
})
export class HomeVehicleModule {}
