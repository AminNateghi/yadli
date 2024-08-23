import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { DashboardPageComponent } from './dashboard-page.component';
import { LoadingModule } from '../../../shared/modules/loading/loading.module';
import { YlSliderModule } from '../../../shared/modules/yl-slider/slider.module';
import { DashboardService } from '../../../shared/services/dashboard.service';
import { VehicleService } from '../../../shared/services/vehicle.service';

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
  providers: [VehicleService, DashboardService],
})
export class DashboardPageModule {}
