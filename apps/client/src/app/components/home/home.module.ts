import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './home.component';
import { LoadingModule } from '../../shared/modules/loading/loading.module';
import { YlSliderModule } from '../../shared/modules/yl-slider/slider.module';
import { YlVehicleBoxModule } from '../../shared/modules/yl-vehicle-box/vehicle-box.module';
import { VehicleService } from '../../shared/services/vehicle.service';
import { TranslocoModule } from '@jsverse/transloco';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
];

@NgModule({
  declarations: [
    HomeComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    LoadingModule,
    TranslocoModule,
    YlVehicleBoxModule,
    YlSliderModule
  ],
  providers: [
    VehicleService
  ]
})
export class HomeModule { }
