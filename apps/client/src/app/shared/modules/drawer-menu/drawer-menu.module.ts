import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { DrawerMenuComponent } from './drawer-menu.component';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { UserService } from '../../services/user.service';
import { IconUserComponent } from '../../icons/icon-user.component';
import { IconSignOutComponent } from '../../icons/icon-signout.component';
import { IconCloseComponent } from '../../icons/icon-close.component';
import { UiSelectThemeModule } from '../select-theme/theme-controller.module';
import { UiSelectLanguageModule } from '../select-language/select-language.module';
import { IconVehicleComponent } from "../../icons/icon-vehicle.component";
import { IconLanguageComponent } from "../../icons/icon-language.component";
import { IconSunComponent } from "../../icons/icon-sun.component";
import { IconHomeComponent } from "../../icons/icon-home.component";

@NgModule({
  declarations: [DrawerMenuComponent],
  imports: [
    CommonModule,
    IconMenuComponent,
    TranslocoModule,
    IconUserComponent,
    IconSignOutComponent,
    IconCloseComponent,
    UiSelectThemeModule,
    UiSelectLanguageModule,
    IconVehicleComponent,
    IconLanguageComponent,
    IconSunComponent,
    IconHomeComponent
],
  exports: [DrawerMenuComponent],
  providers: [UserService],
})
export class DrawerMenuModule {}
