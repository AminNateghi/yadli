import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HomeVehicleComponent } from './home-vehicle.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { YlTextBoxModule } from '../../../shared/modules/yl-text-box/text-box.module';
import { YlSelectBoxModule } from '../../../shared/modules/yl-select-box/select-box.module';
import { YlHeadingModule } from '../../../shared/modules/yl-heading/heading.module';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoModule } from '@jsverse/transloco';
import { IconFuelComponent } from "../../../shared/icons/icon-fuel.component";
import { IconToolsComponent } from "../../../shared/icons/icon-tools.component";
import { IconCostComponent } from "../../../shared/icons/icon-cost.component";
import { UiSelectVehicleModule } from "../../../shared/modules/select-vehicle/select-vehicle.module";

const routes: Routes = [
  {
    path: '',
    component: HomeVehicleComponent
  },
];

@NgModule({
  declarations: [
    HomeVehicleComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    YlTextBoxModule,
    YlSelectBoxModule,
    YlHeadingModule,
    IconFuelComponent,
    IconToolsComponent,
    IconCostComponent,
    UiSelectVehicleModule
],
  providers: [
    VehicleService
  ]
})
export class HomeVehicleModule { }
