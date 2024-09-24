import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarAuthComponent } from './navbar-auth.component';
import { UiSelectLanguageModule } from '../select-language/select-language.module';
import { UiSelectThemeModule } from '../select-theme/theme-controller.module';
import { IconSunComponent } from "../../icons/icon-sun.component";
import { IconLanguageComponent } from "../../icons/icon-language.component";

@NgModule({
  declarations: [
    UiNavbarAuthComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    UiSelectThemeModule,
    UiSelectLanguageModule,
    IconSunComponent,
    IconLanguageComponent
],
  exports: [
    UiNavbarAuthComponent
  ]
})
export class UiNavbarAuthModule { }
