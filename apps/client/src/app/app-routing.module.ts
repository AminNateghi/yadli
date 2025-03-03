import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './infrastructure/guard/auth.guard';
import { LayoutAuthComponent } from './infrastructure/layouts/layout-auth/layout-auth.component';
import { LayoutMainComponent } from './infrastructure/layouts/layout-main/layout-main.component';
import { LayoutFormComponent } from './infrastructure/layouts/layout-form/layout-form.component';
import { AuthenticationService } from './shared/services/authentication.service';
import { SharedService } from './shared/services/shared.service';

const routes: Routes = [
  {
    path: 'home',
    component: LayoutMainComponent,
    loadChildren: () => import('./components/home/home.module').then(m => m.HomeModule),
    canActivate: [AuthGuard],
  },

  {
    path: 'login',
    component: LayoutAuthComponent,
    loadChildren: () => import('./components/auth/login/login.module').then(m => m.LoginModule),
  },
  {
    path: 'register',
    component: LayoutAuthComponent,
    loadChildren: () => import('./components/auth/signup/signup.module').then(m => m.SignUpModule),
  },
  {
    path: 'activate-email',
    component: LayoutAuthComponent,
    loadChildren: () =>
      import('./components/auth/activate-email/activate-email.module').then(m => m.ActivateEmailModule),
  },

  {
    path: 'profile',
    component: LayoutFormComponent,
    loadChildren: () => import('./components/profile/profile.module').then(m => m.ProfileModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'vehicle',
    component: LayoutFormComponent,
    loadChildren: () => import('./components/vehicle/vehicle.module').then(m => m.VehicleModule),
    canActivate: [AuthGuard],
  },

  {
    path: 'page-not-found',
    component: LayoutAuthComponent,
    loadChildren: () => import('./components/other/page-not-found/page-not-found.module').then(m => m.PageNotFoundModule),
  },

  // default page
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // if url doesn't exist redirect to 404 page
  { path: '**', redirectTo: '/page-not-found', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [AuthenticationService, SharedService],
})
export class AppRoutingModule {}
