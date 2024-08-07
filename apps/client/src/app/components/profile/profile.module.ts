import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'view',
    pathMatch: 'prefix',
  },
  {
    path: 'view',
    loadChildren: () => import('./edit/edit-profile.module').then(m => m.EditProfileModule),
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class ProfileModule {}
