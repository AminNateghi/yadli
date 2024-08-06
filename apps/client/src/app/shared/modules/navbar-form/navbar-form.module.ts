import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarFormComponent } from './navbar-form.component';
import { UiThemeControllerModule } from '../theme-controller/theme-controller.module';
import { UiMenuLanguageModule } from '../menu-language/menu-language.module';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { IconArrowComponent } from '../../icons/icon-arrow.component';
import { DrawerMenuModule } from "../drawer-menu/drawer-menu.module";

@NgModule({
  declarations: [UiNavbarFormComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    UiThemeControllerModule,
    UiMenuLanguageModule,
    IconMenuComponent,
    IconArrowComponent,
    DrawerMenuModule
],
  exports: [UiNavbarFormComponent],
})
export class UiNavbarFormModule {}
