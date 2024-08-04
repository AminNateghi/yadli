import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home-vehicle.module').then(m => m.HomeVehicleModule),
  },
  {
    path: 'add',
    loadChildren: () => import('./add/add-vehicle.module').then(m => m.AddVehicleModule),
  },
  {
    path: 'fuel',
    loadChildren: () => import('./fuel/fuel-vehicle.module').then(m => m.FuelVehicleModule),
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class VehicleModule {}
