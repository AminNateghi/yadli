import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: 'form',
    loadChildren: () => import('./form/form-vehicle.module').then(m => m.FormVehicleModule),
  },
  {
    path: 'fuel',
    loadChildren: () => import('./fuel/fuel-vehicle.module').then(m => m.FuelVehicleModule),
  },
  {
    path: 'list',
    loadChildren: () => import('./list/list-vehicle.module').then(m => m.ListVehicleModule),
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class VehicleModule {}
