import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiThemeControllerComponent } from './theme-controller.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconSunComponent } from "../../icons/icon-sun.component";

@NgModule({
  declarations: [UiThemeControllerComponent],
  imports: [CommonModule, TranslocoModule, IconSunComponent],
  exports: [UiThemeControllerComponent],
})
export class UiThemeControllerModule {}
