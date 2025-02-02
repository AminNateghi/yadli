import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { ActivateEmailComponent } from './activate-email.component';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { LoadingModule } from "../../../shared/modules/loading/loading.module";

const routes: Routes = [
  {
    path: '',
    component: ActivateEmailComponent,
  },
];

@NgModule({
  declarations: [ActivateEmailComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    LoadingModule
],
  exports: [],
  providers: [AuthenticationService],
})
export class ActivateEmailModule {}
