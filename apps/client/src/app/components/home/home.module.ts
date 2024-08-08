import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { HomeComponent } from './home-page/home-page.component';
import { LoadingModule } from '../../shared/modules/loading/loading.module';
import { YlSliderModule } from '../../shared/modules/yl-slider/slider.module';
import { VehicleService } from '../../shared/services/vehicle.service';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'vehicles',
    loadChildren: () => import('./vehicle-page/home-vehicle.module').then(m => m.HomeVehicleModule),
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
    YlSliderModule
  ],
  providers: [
    VehicleService
  ]
})
export class HomeModule { }
