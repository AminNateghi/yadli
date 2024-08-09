import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { LoadingModule } from '../../../shared/modules/loading/loading.module';
import { YlSliderModule } from '../../../shared/modules/yl-slider/slider.module';
import { DashboardPageComponent } from './dashboard-page.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
  },
];

@NgModule({
  declarations: [DashboardPageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    LoadingModule,
    YlSliderModule,
    TranslocoModule,
  ],
  providers: [VehicleService],
})
export class DashboardPageModule {}
