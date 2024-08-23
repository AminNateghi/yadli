import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiThemeControllerComponent } from './theme-controller.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconSunComponent } from '../../icons/icon-sun.component';
import { UserService } from '../../services/user.service';

@NgModule({
  declarations: [UiThemeControllerComponent],
  imports: [CommonModule, TranslocoModule, IconSunComponent],
  exports: [UiThemeControllerComponent],
  providers: [UserService],
})
export class UiThemeControllerModule {}
