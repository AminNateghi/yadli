import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: 'form',
    loadChildren: () => import('./form/form-vehicle.module').then(m => m.FormVehicleModule),
  },
  {
    path: 'list',
    loadChildren: () => import('./list/list-vehicle.module').then(m => m.ListVehicleModule),
  },
  {
    path: 'fuel',
    loadChildren: () => import('./fuel/fuel-vehicle.module').then(m => m.FuelVehicleModule),
  },
  {
    path: 'expense',
    loadChildren: () => import('./expense/expense-vehicle.module').then(m => m.ExpenseVehicleModule),
  },
  {
    path: 'service',
    loadChildren: () => import('./service/service-vehicle.module').then(m => m.ServiceVehicleModule),
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class VehicleModule {}
