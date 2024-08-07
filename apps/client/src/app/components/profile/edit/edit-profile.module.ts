import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EditProfileComponent } from './edit-profile.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../../shared/services/user.service';
import { TranslocoModule } from '@jsverse/transloco';

const routes: Routes = [
  {
    path: '',
    component: EditProfileComponent
  },
];

@NgModule({
  declarations: [
    EditProfileComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    TranslocoModule
  ],
  providers: [
    UserService
  ]
})
export class EditProfileModule { }
