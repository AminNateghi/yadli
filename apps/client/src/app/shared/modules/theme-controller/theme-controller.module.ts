import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiThemeControllerComponent } from './theme-controller.component';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [UiThemeControllerComponent],
  imports: [CommonModule, TranslocoModule],
  exports: [UiThemeControllerComponent],
})
export class UiThemeControllerModule {}
