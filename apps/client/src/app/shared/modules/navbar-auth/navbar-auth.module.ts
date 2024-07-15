import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarAuthComponent } from './navbar-auth.component';
import { UiThemeControllerModule } from '../theme-controller/theme-controller.module';
import { UiMenuLanguageModule } from '../menu-language/menu-language.module';

@NgModule({
  declarations: [
    UiNavbarAuthComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    UiThemeControllerModule,
    UiMenuLanguageModule
  ],
  exports: [
    UiNavbarAuthComponent
  ]
})
export class UiNavbarAuthModule { }
