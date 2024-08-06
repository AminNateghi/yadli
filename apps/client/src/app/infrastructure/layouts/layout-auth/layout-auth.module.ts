import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { RouterModule } from '@angular/router';
import { LayoutAuthComponent } from './layout-auth.component';
import { UiNavbarAuthModule } from '../../../shared/modules/navbar-auth/navbar-auth.module';

@NgModule({
  declarations: [LayoutAuthComponent],
  imports: [CommonModule, RouterModule, TranslocoModule, UiNavbarAuthModule],
  exports: [LayoutAuthComponent],
})
export class LayoutAuthModule {}
