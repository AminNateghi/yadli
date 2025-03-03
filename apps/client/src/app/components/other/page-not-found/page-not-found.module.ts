import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { PageNotFoundComponent } from './page-not-found.component';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { LoadingModule } from '../../../shared/modules/loading/loading.module';

const routes: Routes = [
  {
    path: '',
    component: PageNotFoundComponent,
  },
];

@NgModule({
  declarations: [PageNotFoundComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    LoadingModule,
  ],
  exports: [],
  providers: [AuthenticationService],
})
export class PageNotFoundModule {}
