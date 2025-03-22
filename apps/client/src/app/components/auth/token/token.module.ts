import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { TokenComponent } from './token.component';
import { AuthenticationService } from '../../../shared/services/authentication.service';

const routes: Routes = [
  {
    path: '',
    component: TokenComponent,
  },
];

@NgModule({
  declarations: [TokenComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
  ],
  exports: [],
  providers: [AuthenticationService],
})
export class TokenModule {}
