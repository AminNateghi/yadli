import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarAuthComponent } from './navbar-auth.component';
import { UiMenuLanguageModule } from '../menu-language/menu-language.module';
import { UiSelectThemeModule } from '../select-theme/theme-controller.module';

@NgModule({
  declarations: [
    UiNavbarAuthComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    UiSelectThemeModule,
    UiMenuLanguageModule
  ],
  exports: [
    UiNavbarAuthComponent
  ]
})
export class UiNavbarAuthModule { }
