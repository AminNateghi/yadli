import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { DrawerMenuComponent } from './drawer-menu.component';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { UserService } from '../../services/user.service';
import { IconUserComponent } from '../../icons/icon-user.component';
import { IconSignOutComponent } from '../../icons/icon-signout.component';
import { IconCloseComponent } from '../../icons/icon-close.component';
import { UiThemeControllerModule } from '../theme-controller/theme-controller.module';
import { UiMenuLanguageModule } from '../menu-language/menu-language.module';
import { IconVehicleComponent } from "../../icons/icon-vehicle.component";

@NgModule({
  declarations: [DrawerMenuComponent],
  imports: [
    CommonModule,
    IconMenuComponent,
    TranslocoModule,
    IconUserComponent,
    IconSignOutComponent,
    IconCloseComponent,
    UiThemeControllerModule,
    UiMenuLanguageModule,
    IconVehicleComponent
],
  exports: [DrawerMenuComponent],
  providers: [UserService],
})
export class DrawerMenuModule {}
