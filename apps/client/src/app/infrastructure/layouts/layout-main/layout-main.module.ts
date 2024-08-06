import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { RouterModule } from '@angular/router';
import { LayoutMainComponent } from './layout-main.component';
import { UiNavbarModule } from "../../../shared/modules/navbar/navbar.module";
import { UiNavbarBottomModule } from "../../../shared/modules/navbar-bottom/navbar-bottom.module";

@NgModule({
  declarations: [LayoutMainComponent],
  imports: [CommonModule, RouterModule, TranslocoModule, UiNavbarModule, UiNavbarBottomModule],
  exports: [LayoutMainComponent],
})
export class LayoutMainModule {}
