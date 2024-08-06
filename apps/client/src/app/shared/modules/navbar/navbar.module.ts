import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarComponent } from './navbar.component';
import { UiThemeControllerModule } from '../theme-controller/theme-controller.module';
import { UiMenuLanguageModule } from '../menu-language/menu-language.module';
import { IconMenuComponent } from "../../icons/icon-menu.component";
import { DrawerMenuModule } from "../drawer-menu/drawer-menu.module";

@NgModule({
  declarations: [
    UiNavbarComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    UiThemeControllerModule,
    UiMenuLanguageModule,
    IconMenuComponent,
    DrawerMenuModule
],
  exports: [
    UiNavbarComponent
  ]
})
export class UiNavbarModule { }
