import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./dashboard-page/dashboard-page.module').then(m => m.DashboardPageModule),
  },
  {
    path: 'vehicles',
    loadChildren: () => import('./vehicle-page/vehicle-page.module').then(m => m.HomeVehicleModule),
  },
  {
    path: 'timeline',
    loadChildren: () => import('./timeline-page/timeline-page.module').then(m => m.TimelinePageModule),
  },
  {
    path: 'ui',
    loadChildren: () => import('./ui-page/ui-page.module').then(m => m.UiPageModule),
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class HomeModule {}
