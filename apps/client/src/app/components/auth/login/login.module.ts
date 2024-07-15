import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { LoginComponent } from './login.component';
import { AuthService } from '../../../shared/services/auth.service';
import { UiNavbarAuthModule } from '../../../shared/modules/navbar-auth/navbar-auth.module';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
];

@NgModule({
  declarations: [LoginComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    UiNavbarAuthModule,
  ],
  exports: [],
  providers: [AuthService],
})
export class LoginModule {}
