import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { RouterModule } from '@angular/router';
import { LayoutFormComponent } from './layout-form.component';
import { UiNavbarFormModule } from '../../../shared/modules/navbar-form/navbar-form.module';

@NgModule({
  declarations: [LayoutFormComponent],
  imports: [CommonModule, RouterModule, TranslocoModule, UiNavbarFormModule],
  exports: [LayoutFormComponent],
})
export class LayoutFormModule {}
