import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectThemeComponent } from './select-theme.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconSunComponent } from '../../icons/icon-sun.component';
import { UserService } from '../../services/user.service';

@NgModule({
  declarations: [UiSelectThemeComponent],
  imports: [CommonModule, TranslocoModule, IconSunComponent],
  exports: [UiSelectThemeComponent],
  providers: [UserService],
})
export class UiSelectThemeModule {}
