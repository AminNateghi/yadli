import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangePasswordComponent } from './change-password.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../../shared/services/user.service';
import { TranslocoModule } from '@jsverse/transloco';
import { IconCloseComponent } from "../../../shared/icons/icon-close.component";

const routes: Routes = [
  {
    path: '',
    component: ChangePasswordComponent
  },
];

@NgModule({
  declarations: [
    ChangePasswordComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    TranslocoModule,
    IconCloseComponent
],
  providers: [
    UserService
  ]
})
export class ChangePasswordModule { }
