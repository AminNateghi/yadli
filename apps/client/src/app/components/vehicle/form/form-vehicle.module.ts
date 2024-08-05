import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormVehicleComponent } from './form-vehicle.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { YlTextBoxModule } from '../../../shared/modules/yl-text-box/text-box.module';
import { YlSelectBoxModule } from '../../../shared/modules/yl-select-box/select-box.module';
import { YlHeadingModule } from '../../../shared/modules/yl-heading/heading.module';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoModule } from '@jsverse/transloco';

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
    YlTextBoxModule,
    YlSelectBoxModule,
    YlHeadingModule
  ],
  providers: [
    VehicleService
  ]
})
export class FormVehicleModule { }
